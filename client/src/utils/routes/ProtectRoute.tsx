import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../../module/auth/hooks/useUser";


export function ProtectRoute({allowedRoles}: {allowedRoles: string[]}) {
    const {
        user,
        loading
    } = useUser();

    if(loading) {
        return <div>Loading ......</div>
    };

    if(!user) {
        return <Navigate to={'/login'} replace/>;
    }

    const userRole = user.role;
    if(!allowedRoles.includes(userRole)) {
        return <Navigate to={'/login'} replace/>
    }


    return <Outlet />
}