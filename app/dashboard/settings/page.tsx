import ProfileCard from "@/components/settings/ProfileCard";
import AppearanceCard from "@/components/settings/AppearanceCard";
import DataDisplayCard from "@/components/settings/DataDisplayCard";
import SecurityCard from "@/components/settings/SecurityCard";
import AccountSummary from "@/components/settings/AccountSummary";
import DangerZone from "@/components/settings/DangerZone";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">

      <div className="mb-10">
        <h1 className="text-5xl font-bold">
          Settings
        </h1>

        <p className="text-zinc-400 mt-3">
          Manage your account and preferences.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 space-y-8">

          <ProfileCard />

          <AppearanceCard />

          <DataDisplayCard />

          <SecurityCard />

          <DangerZone />

        </div>

        <div>

          <AccountSummary />

        </div>

      </div>

    </div>
  );
}