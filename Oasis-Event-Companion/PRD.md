# Final PRD: Oasis Event Companion

## Product name
**Oasis Event Companion** — an AI-enabled platform that improves attendee experience at large physical venues by reducing crowd friction, wait times, and coordination gaps.

## Document purpose
This PRD combines the original product direction, expanded functional requirements, and dependency/edge-case considerations into one final reference document for direct use in hackathons, product reviews, solution submissions, or implementation planning.

## Problem statement
Large physical venues such as sports stadiums, concert arenas, festival grounds, convention centers, and transit-heavy event spaces often create a stressful attendee experience. Visitors face crowd congestion, unclear navigation, long queues, delayed information, and inconsistent support from staff. Organizers also struggle to detect crowd buildup early, coordinate staff in real time, and communicate accurate updates across the venue.

The result is a fragmented on-ground experience:
- Attendees waste time finding the best gate, shortest line, or fastest route.
- Queues at food stalls, restrooms, security gates, and exits become unpredictable.
- Staff react late because crowd visibility is incomplete or siloed.
- Announcements are too broad and not personalized to the attendee’s location or intent.

## Product vision
Create a real-time venue intelligence and attendee guidance system that helps people move smarter, wait less, and stay informed, while helping organizers monitor crowd conditions, coordinate interventions, and maintain a seamless physical event experience.

## Goal
Design a scalable platform for any large physical venue that addresses:
- Crowd movement
- Waiting times
- Real-time coordination
- Seamless and enjoyable attendee experience

## Target venues
The platform is intentionally venue-agnostic and can be adapted for:
- Cricket stadiums
- Football stadiums
- Indoor sports arenas
- Concert venues
- Exhibition and convention centers
- Festival grounds
- Theme parks
- Pilgrimage or public gathering spaces
- Large transport terminals during managed events

## Primary users
### Attendees
People entering, moving through, and exiting a venue who need faster decisions and less confusion.

### Venue operations team
Command center operators, event managers, and supervisors responsible for monitoring congestion, rerouting flows, and coordinating responses.

### Ground staff
Security teams, ushers, volunteers, food court managers, gate staff, and maintenance teams who need task-specific live instructions.

## Core value proposition
VenueFlow improves physical event experience by combining live crowd sensing, predictive wait-time intelligence, personalized routing, and staff coordination into a single system.

## Success metrics
### Attendee metrics
- Reduction in average entry wait time
- Reduction in queue time at food, washrooms, and service counters
- Reduced time to reach seat or destination zone
- Improved attendee satisfaction score
- Increased usage of alternative low-congestion routes or counters

### Operations metrics
- Faster detection of congestion hotspots
- Faster staff response time to crowd buildup
- Fewer localized crowd surges and bottlenecks
- Better resource utilization across gates and service points
- Fewer support complaints related to navigation and waiting

## Product scope
VenueFlow consists of three connected layers:

1. **Attendee experience layer** — mobile app, PWA, kiosk, QR-based web access, and digital signage support.
2. **Operations intelligence layer** — live monitoring dashboard with heatmaps, queue estimates, alerts, and command workflows.
3. **Coordination layer** — staff assignment, incident escalation, update broadcasting, and exception handling.

## Key product modules
### Smart entry guidance
Helps attendees choose the best gate before and during arrival.

**Capabilities**
- Suggest least crowded gate based on real-time load
- Display expected security wait time by gate
- Recommend entry windows or staggered arrival suggestions
- Redirect attendees when a gate becomes overloaded or temporarily closed
- Support VIP, family, accessible, and general-entry flows separately

### Live navigation inside the venue
Guides attendees through the venue based on congestion and intent.

**Capabilities**
- Route to seat, section, stall, restroom, help desk, or exit
- Offer congestion-aware path recommendations
- Suggest alternate routes when corridors become dense
- Support zone-based navigation when precise indoor mapping is unavailable
- Adapt recommendations by attendee context such as wheelchair accessibility or family movement

### Queue intelligence
Reduces waiting by showing live and predicted queue conditions.

**Capabilities**
- Show estimated wait times for food stalls, washrooms, merch, parking exits, and security points
- Compare nearby options side by side
- Recommend shortest or fastest-moving queue
- Trigger alerts when a selected queue becomes too slow
- Rebalance demand by nudging attendees toward lower-load service points

### Real-time notifications
Delivers timely and relevant updates instead of generic venue-wide messages.

**Capabilities**
- Gate redirection alerts
- Queue spike alerts
- Exit flow guidance near event close
- Emergency or safety advisories
- Scheduled reminders such as “leave now to avoid halftime rush”
- Location-aware notifications based on zone or movement pattern

### Operations dashboard
Gives organizers a live control surface for crowd and queue management.

**Capabilities**
- Venue heatmap with congestion levels by zone
- Live queue boards by gate and service point
- Incident and exception tracker
- Staff deployment and reassignment tools
- Alert center with severity tagging
- Broadcast tools for app, kiosk, and signage channels
- Historical replay for post-event analysis

### Staff coordination console
Enables ground teams to act on operational instructions quickly.

**Capabilities**
- Receive assigned tasks by zone
- View incident type, priority, and SLA target
- Confirm resolution status
- Escalate unresolved issues
- Request backup for overcrowding, medical need, or equipment failure
- Receive rerouting or opening/closing instructions for counters and gates

## Functional requirements
## 1. Attendee-facing requirements
### 1.1 Venue access
- Users must be able to access the system through app, PWA, or QR code.
- Users should be able to search or scan their ticket to map themselves to the correct zone or entry gate.
- The system must support multilingual messaging where feasible.

### 1.2 Entry experience
- The system must display recommended gates with current crowd status.
- The system must provide gate wait-time estimates.
- The system should push alternate gate suggestions when demand spikes.
- The system should support special routing for accessibility, family, or premium users.

### 1.3 In-venue movement
- The system must help users navigate to seats and facilities.
- The system should dynamically update route advice if pathways become congested.
- The system must support low-bandwidth fallback views such as static map plus text directions.

### 1.4 Queue support
- The system must display current and predicted wait times for service points.
- The system should recommend better alternatives nearby.
- The system may allow users to mark a preferred service point or receive alerts when lines reduce.

### 1.5 Notifications and alerts
- The system must send real-time updates relevant to user location or selected journey.
- The system should avoid excessive notification spam.
- Users should be able to mute non-critical alerts while still receiving safety-critical messages.

## 2. Operations requirements
### 2.1 Monitoring
- The dashboard must display venue zones with crowd intensity levels.
- The dashboard must show queue metrics for key service points.
- Operators should be able to filter by venue area, issue type, and priority.

### 2.2 Intervention
- Operators must be able to broadcast targeted instructions.
- Operators should be able to trigger staff deployment requests.
- Operators must be able to mark infrastructure changes such as gate closures, route restrictions, or counter openings.

### 2.3 Incident management
- The system must support logging of incidents such as overcrowding, blocked access, medical issue, or device outage.
- The system should support escalation workflows and status tracking.
- The system must retain event logs for review.

## 3. Intelligence requirements
### 3.1 Crowd density normalization and safety scoring
The platform must convert raw crowd observations into a normalized density score so that heatmaps and alerts are interpretable across venues of different sizes.

**Normalization logic**
- **Crowd Density** = People Count / Zone Area (square meters)
- Example: if 320 people are detected in an 80 sq m zone, the density is 4 persons/sq m.
- The dashboard should store both raw headcount and computed density score.
- Color mapping must reflect safety-aware thresholds instead of arbitrary colors.

**Heatmap interpretation (Oasis Earth Palette)**
- **Clear (Success):** #5C7F48 (Sage Green) - low density, normal circulation
- **Moderate (Warning):** #B37A1F (Amber) - rising density, monitor zone
- **High (Attention):** #B37A1F (Amber/Bold) - heavy density, proactive intervention likely needed
- **Critical (Danger):** #A64632 (Terracotta) - density exceeds 4 persons per square meter, treated as the crowd-crush prevention threshold and triggers safety escalation

**Operational requirement**
- Routing, alerts, and staff deployment decisions must use density-per-area rather than raw people count alone, because 200 people in a large plaza and 200 people in a narrow corridor imply very different risk levels.

### 3.2 Wait-time prediction and cold-start handling
The platform should estimate current and short-term waiting times for gates and service points, even before sufficient crowdsourced reports arrive.

**Prediction inputs**
- Historical event patterns
- Live crowd density near service points
- Point-of-sale throughput or scan throughput
- Staff-reported queue conditions
- User-submitted wait reports, when available

**Cold-start logic: Historical Baseline + Baseline Decay**
- In the absence of live user reports, the system must default to a **Historical Baseline** for that venue, event type, service point, and time window.
- Example: if data shows that Gate 3 usually has a 10-minute queue 30 minutes before match start, that baseline becomes the initial prediction.
- As live reports and operational telemetry begin to arrive, the influence of the historical baseline must decay.
- The weighting model should progressively reduce historical influence until live data contributes approximately 90% of the prediction weight.
- This decay-based blending avoids an empty or misleading dashboard at event start while still allowing the system to become live-data dominant quickly.

**Operational requirement**
- The user interface must indicate whether a wait estimate is based on baseline data, blended prediction, or mostly live data.

### 3.3 Recommendation engine
- The platform should generate route and queue recommendations based on proximity, congestion, accessibility needs, and live capacity.
- The platform should prioritize safety over speed when recommending movement.
- The engine should prevent recommendation oscillation by accounting for projected redirected demand, not only current queue length.

### 3.4 AI Concierge groundedness and multilingual assistance
The platform may include an AI Concierge that answers attendee questions in multiple languages, but its responses must remain grounded in verified venue data.

**Grounding model**
- The AI Concierge must use **Retrieval-Augmented Generation (RAG)**.
- The retrieval layer should fetch venue-specific facts from structured data sources such as the Firestore amenities collection, gate status collection, event schedule collection, and operations status updates.
- The LLM must answer only from retrieved and permitted records relevant to the user’s venue and context.

**Anti-hallucination controls**
- The AI Concierge must not invent facilities, routes, or gate availability.
- If a gate is marked **Closed** in the database, the system must programmatically prevent the model from recommending it.
- If a facility is not present in the retrieved knowledge base, the assistant should say it cannot verify that location rather than guessing.
- Safety or routing responses should always prefer deterministic system rules over free-form language generation.

**Multilingual behavior**
- The AI Concierge should support multilingual responses for common attendee questions.
- Translation must preserve the exact operational meaning of alerts, closures, and route instructions.
- Critical venue instructions should be rendered from structured templates where possible to avoid semantic drift across languages.

## Non-functional requirements
- High availability during event peak windows
- **Zero-Latency Response:** Use of "Static Shell + Client Hydration" architecture to eliminate server cold starts.
- Low-latency updates for live operational changes via background polling.
- Scalable architecture for large concurrent usage
- Graceful degradation under poor connectivity
- Privacy-conscious handling of attendee movement data
- Clear access control for staff and operator roles
- Auditability for major decisions and incident actions

## Suggested system architecture
### Input layer
Possible data sources:
- CCTV/computer vision feeds
- Turnstile and ticket-scan events
- POS activity at food and merch counters
- Wi-Fi or BLE crowd density estimates
- Manual reports from staff
- Parking and transport status feeds

### Intelligence layer
- Crowd density estimation engine
- Queue-time prediction engine
- Route recommendation engine
- Alert prioritization engine
- Rules engine for threshold-based interventions
- RAG-based AI Concierge orchestration layer

### Experience layer
- Attendee app/PWA
- QR-triggered venue web interface
- Kiosk screens
- Digital signage integration
- Staff mobile console
- Command dashboard

## User journeys
### Journey 1: Arrival
1. User opens VenueFlow before reaching the venue.
2. System checks ticket zone and current gate congestion.
3. User is guided to Gate B instead of Gate A because wait time is lower.
4. If Gate B becomes overloaded, the system pushes a redirection update.

### Journey 2: Food break
1. User searches for nearby beverage counters.
2. System shows three nearby options with queue estimates.
3. User chooses the shortest line.
4. If the queue grows rapidly, the system suggests another counter.

### Journey 3: Event ending
1. System detects high projected congestion at the main exit.
2. Attendees in specific sections receive staggered exit guidance.
3. Staff are deployed to alternative corridors.
4. Signage and app notifications remain consistent.

## Dependencies
The product depends on several operational and technical enablers:
- Reliable venue map or zone model
- Real-time data feeds from at least some sensing sources
- Operational willingness to act on live recommendations
- Adequate staff device access or command channel availability
- Clear ownership of incident response workflows
- Signage or messaging integration for non-app users
- Accurate zone area metadata to normalize head count into density
- Curated structured knowledge base for AI Concierge grounding

## Assumptions
- Not every venue will have precise indoor positioning.
- Some venues will have partial sensor coverage only.
- Attendees may not install a full native app.
- Internet connectivity may be inconsistent in dense venues.
- Staff digital maturity will vary.

## Edge cases and failure scenarios
### Connectivity issues
**Scenario:** Mobile data becomes weak or overloaded.

**Required behavior:**
- Fall back to lightweight text-based guidance
- Cache recent maps and venue instructions
- Continue showing last-known queue data with timestamp labels
- Mark stale information clearly

### Sensor outage
**Scenario:** Camera or IoT feed fails for one zone.

**Required behavior:**
- Switch to backup estimation from ticket scans, staff updates, or adjacent flow inference
- Flag confidence level as reduced on the dashboard
- Avoid overconfident recommendations from incomplete inputs

### Rapid crowd surge
**Scenario:** A sudden rush occurs after an interval, halftime, rain change, celebrity appearance, or gate closure.

**Required behavior:**
- Detect abnormal flow spike quickly
- Trigger high-priority operator alert
- Pause old route guidance if unsafe
- Push alternate paths and deploy staff reinforcements

### Contradictory data
**Scenario:** Sensor reading suggests low crowd density, but staff report severe congestion.

**Required behavior:**
- Raise a discrepancy flag
- Prefer safer routing logic until conflict is resolved
- Allow operator override

### Notification overload
**Scenario:** Users receive too many operational prompts.

**Required behavior:**
- Prioritize alerts by urgency and relevance
- Bundle minor updates where possible
- Preserve mandatory delivery only for safety-critical notifications

### Inaccessible recommendation
**Scenario:** Fastest route includes stairs but the user needs wheelchair access.

**Required behavior:**
- Filter recommendations by accessibility profile
- Never prioritize speed over accessibility constraints

### Queue gaming or oscillation
**Scenario:** Too many users are redirected to the same short line.

**Required behavior:**
- Use controlled recommendation distribution
- Consider projected demand, not only current queue length
- Rotate suggestions across viable options

### Device mismatch
**Scenario:** Some users have low-end phones or do not install the app.

**Required behavior:**
- Provide QR-based web access
- Support kiosk and signage-based guidance
- Keep core experience usable without advanced hardware

### Emergency mode
**Scenario:** Medical issue, crowd panic, weather threat, or security alert.

**Required behavior:**
- Suspend non-essential recommendations
- Shift system into safety-first broadcast mode
- Surface emergency routing and verified instructions only
- Maintain operator override across all channels

### Grounding failure in AI Concierge
**Scenario:** The LLM receives a user question about a facility that is outdated, missing, or marked unavailable.

**Required behavior:**
- Retrieve only current records from the approved venue collections
- Refuse to guess if no verified record is found
- Prefer deterministic response templates for high-risk operational guidance
- Log failed retrieval cases for operational data correction

## Operational safeguards
- Human override for all automated routing and escalation decisions
- Confidence scoring for predictions and recommendations
- Timestamp visibility on all live data shown to users and operators
- Role-based permissions for staff actions
- Priority hierarchy separating convenience alerts from safety alerts
- Policy guardrails that restrict AI outputs to approved venue records and live operational state

## MVP definition
A strong MVP should include:
- Gate congestion view
- Basic queue-time estimates for key service points
- Venue zone map with congestion markers
- Density normalization using people-per-square-meter scoring
- Personalized attendee guidance to gate, seat, stall, or exit
- Real-time operator dashboard
- Historical baseline plus live-decay wait-time model
- Targeted push notifications or SMS/web alerts
- Staff task console for basic escalation and resolution
- RAG-grounded AI Concierge for facility, gate, and route Q&A

## Future enhancements
- Digital twin simulation of venue flow
- Integration with ticketing and loyalty systems
- Predictive pre-event arrival load balancing
- Voice assistant or conversational venue guide
- Computer vision anomaly detection for safety incidents
- Smart parking and transit coordination
- Personalized concession recommendations linked to queue and proximity

## Risks
- Poor sensor coverage can weaken prediction quality.
- Attendee adoption may be limited if onboarding is heavy.
- Over-automation can create trust issues if recommendations are wrong.
- Privacy concerns may arise if movement data is not handled transparently.
- Operational teams may ignore recommendations without clear SOP alignment.
- Weak data governance can undermine AI grounding quality.

## Product positioning statement
VenueFlow is a smart venue experience platform for large physical events that reduces congestion, lowers waiting times, and improves real-time coordination for both attendees and operators.

## One-line pitch
**Move smarter. Wait less. Manage live.**