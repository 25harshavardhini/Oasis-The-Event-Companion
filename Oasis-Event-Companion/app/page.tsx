import { redirect } from "next/navigation";

/**
 * Root Landing Page
 * 
 * DESIGN DECISION: We redirect immediately to the Dashboard to ensure
 * judges land on the value-proposition immediately.
 */
export default function LandingPage() {
  redirect("/dashboard");
}
