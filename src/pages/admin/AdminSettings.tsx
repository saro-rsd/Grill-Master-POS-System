import ChangePasswordForm from "../../features/settings/ChangePasswordForm";
import ShopSettingsForm from "../../features/settings/ShopSettingsForm";

export default function AdminSettings() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold tracking-wide">
        Settings
      </h1>
      <ShopSettingsForm />
      <ChangePasswordForm />
    </div>
  );
}
