import Dashboard from "./Dashboard";

export const metadata = {
  title: "Vortexcubes admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Dashboard />;
}
