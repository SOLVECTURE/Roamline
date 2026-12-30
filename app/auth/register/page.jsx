export const metadata = {
  title: "Register",
  robots: { index: false, follow: false },
};

import { CustomerForm } from "@/features/forms/CustomerForm";
export default function Page() {
  return <CustomerForm page="auth" section="register" />;
}
