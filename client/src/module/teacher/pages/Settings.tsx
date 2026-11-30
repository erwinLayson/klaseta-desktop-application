export function SettingsPages() {
    return (
        <div className="dashboard-page">
            <div className="dashboard-page-header">
                <div>
                    <h1 className="dashboard-page-title">Settings</h1>
                    <p className="dashboard-page-subtitle">
                        Manage your account preferences and profile details.
                    </p>
                </div>
            </div>

            <div className="dashboard-card">
                <h2 className="dashboard-card-title">Profile Preferences</h2>
                <p className="dashboard-card-muted mt-1">
                    Account and workspace configuration options will appear here.
                </p>
            </div>
        </div>
    );
}
