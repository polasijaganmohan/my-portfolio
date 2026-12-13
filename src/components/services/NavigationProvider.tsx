import { useEffect, type ReactNode } from "react"
import { useNavigate } from "react-router";
import { setNavigate } from "./navigationService";

interface NavigationProviderProps {
    children: ReactNode;
}

const NavigationProvider = ({
    children,
}: NavigationProviderProps) => {
    const navigate = useNavigate();
    useEffect(() => {
        setNavigate(navigate);
    }, [navigate]);
    return <>{children}</>
}
export default NavigationProvider;
