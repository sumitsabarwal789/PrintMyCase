import { redirect } from "next/navigation";

// My orders now lives in the account section; keep old links working.
export default function Page() {
  redirect("/account/orders");
}
