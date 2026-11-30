import { useUser } from "../../auth/hooks/useUser";

export function DashboardPages() {
    const { user } = useUser();

    return (
        <div className="dashboard-page">
            <div className="dashboard-page-header">
                <div>
                    <h1 className="dashboard-page-title">
                        Welcome{user?.username ? `, ${user.username}` : ""}
                    </h1>
                    <p className="dashboard-page-subtitle">
                        Overview of your Klaseta workspace and academic modules.
                    </p>
                </div>
                {user?.role && (
                    <span className="dashboard-accent-tag capitalize">
                        {user.role}
                    </span>
                )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <section className="dashboard-card">
                    <p className="dashboard-card-muted">Active Role</p>
                    <p className="dashboard-stat-value capitalize">
                        {user?.role ?? "Member"}
                    </p>
                </section>

                <section className="dashboard-card">
                    <p className="dashboard-card-muted">Account Email</p>
                    <p className="mt-2 truncate text-sm font-medium text-[var(--color-text-primary)]">
                        {user?.email ?? "—"}
                    </p>
                </section>

                <section className="dashboard-card">
                    <p className="dashboard-card-muted">Status</p>
                    <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-success)]">
                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[var(--color-success)]"
                        />
                        Signed in
                    </p>
                </section>
            </div>
        </div>
    );
}
