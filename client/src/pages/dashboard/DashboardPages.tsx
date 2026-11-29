import { useUser } from "../../hooks/useUser";

export function DashboardPages() {
    const {user} = useUser();
    console.log(user)
    return( 
        <div className="dashboard-page">
            <p>{user?.username}</p>
        </div>
    );
}
