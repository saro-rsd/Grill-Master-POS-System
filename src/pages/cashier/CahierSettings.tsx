import ChangePasswordForm from "../../features/settings/ChangePasswordForm";

export default function CashierSettings() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold tracking-wide">
        Settings
      </h1>
      <ChangePasswordForm />
    </div>
  );
}
