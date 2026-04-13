param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectId,

    [string]$Region = "asia-south1",
    [string]$ArtifactRegion = "",
    [string]$Repository = "oasis-cloud-run",
    [string]$BackendService = "oasis-backend",
    [string]$FrontendService = "oasis-event-companion",
    [switch]$SkipDatabaseSetup
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

if (-not $ArtifactRegion) {
    $ArtifactRegion = $Region
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $root "Oasis-Backend"
$frontendDir = Join-Path $root "Oasis-Event-Companion"
$backendEnvFile = Join-Path $backendDir ".env"
$backendBuildConfig = Join-Path $root ".gcp\cloudbuild.backend.yaml"
$frontendBuildConfig = Join-Path $root ".gcp\cloudbuild.frontend.yaml"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backendImage = "{0}-docker.pkg.dev/{1}/{2}/{3}:{4}" -f $ArtifactRegion, $ProjectId, $Repository, $BackendService, $timestamp
$frontendImage = "{0}-docker.pkg.dev/{1}/{2}/{3}:{4}" -f $ArtifactRegion, $ProjectId, $Repository, $FrontendService, $timestamp

function Write-Step {
    param([string]$Message)
    Write-Host ""
    Write-Host "==> $Message" -ForegroundColor Cyan
}

function Require-Command {
    param([string]$Name)
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "Missing required command: $Name"
    }
}

function Require-File {
    param([string]$Path)
    if (-not (Test-Path -LiteralPath $Path)) {
        throw "Missing required file: $Path"
    }
}

function Ensure-ArtifactRepository {
    Write-Step "Ensuring Artifact Registry repository '$Repository' exists in $ArtifactRegion"

    try {
        $null = gcloud artifacts repositories describe $Repository `
            --location $ArtifactRegion `
            --project $ProjectId 2>$null
        
        Write-Host "Artifact Registry repository already exists."
        return
    } catch {
        # Repository not found, proceed to create
    }

    gcloud artifacts repositories create $Repository `
        --repository-format docker `
        --location $ArtifactRegion `
        --description "Container images for Oasis Cloud Run services" `
        --project $ProjectId `
        --quiet
}

function Get-RunServiceUrl {
    param([string]$ServiceName)

    return (gcloud run services describe $ServiceName `
        --region $Region `
        --project $ProjectId `
        --format 'value(status.url)').Trim()
}

Require-Command "gcloud"
Require-Command "npm"
Require-File $backendBuildConfig
Require-File $frontendBuildConfig
Require-File $backendEnvFile

Write-Step "Checking active gcloud account"
$activeAccount = (gcloud auth list --filter=status:ACTIVE --format 'value(account)' 2>$null).Trim()
if (-not $activeAccount) {
    throw "No active gcloud account found. Run 'gcloud auth login' and rerun this script."
}
Write-Host "Using gcloud account: $activeAccount"

Write-Step "Configuring gcloud project"
gcloud config set project $ProjectId --quiet | Out-Null

Write-Step "Enabling required Google Cloud APIs"
gcloud services enable `
    run.googleapis.com `
    cloudbuild.googleapis.com `
    artifactregistry.googleapis.com `
    --project $ProjectId `
    --quiet

Ensure-ArtifactRepository

if (-not $SkipDatabaseSetup) {
    Write-Step "Pushing Prisma schema and seeding the database"
    Push-Location $backendDir
    try {
        npm run db:push
        npx prisma db seed
    }
    finally {
        Pop-Location
    }
}

Write-Step "Building backend image"
gcloud builds submit $backendDir `
    --project $ProjectId `
    --config $backendBuildConfig `
    --substitutions "_IMAGE=$backendImage"

Write-Step "Deploying backend service '$BackendService' to Cloud Run"
gcloud run deploy $BackendService `
    --project $ProjectId `
    --region $Region `
    --image $backendImage `
    --allow-unauthenticated `
    --port 8080 `
    --cpu 1 `
    --memory 1Gi `
    --env-vars-file $backendEnvFile `
    --quiet

$backendUrl = Get-RunServiceUrl -ServiceName $BackendService
if (-not $backendUrl) {
    throw "Backend deploy completed, but the Cloud Run service URL could not be resolved."
}
Write-Host "Backend URL: $backendUrl"

Write-Step "Building frontend image against the deployed backend URL"
gcloud builds submit $frontendDir `
    --project $ProjectId `
    --config $frontendBuildConfig `
    --substitutions "_IMAGE=$frontendImage,_NEXT_PUBLIC_API_URL=$backendUrl"

Write-Step "Deploying frontend service '$FrontendService' to Cloud Run"
gcloud run deploy $FrontendService `
    --project $ProjectId `
    --region $Region `
    --image $frontendImage `
    --allow-unauthenticated `
    --port 8080 `
    --cpu 1 `
    --memory 1Gi `
    --quiet

$frontendUrl = Get-RunServiceUrl -ServiceName $FrontendService
if (-not $frontendUrl) {
    throw "Frontend deploy completed, but the Cloud Run service URL could not be resolved."
}

Write-Host ""
Write-Host "Deployment complete." -ForegroundColor Green
Write-Host "Backend:  $backendUrl"
Write-Host "Frontend: $frontendUrl"
