import { redirect } from "next/navigation";

// The journey is now the home page. This keeps older /journey links working.
export default function JourneyRedirect() {
  redirect("/");
}
