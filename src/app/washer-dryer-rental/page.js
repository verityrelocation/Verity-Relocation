import { redirect } from "next/navigation";

// The washer and dryer rental page is now the home page.
export default function WasherDryerRentalRedirect() {
  redirect("/");
}
