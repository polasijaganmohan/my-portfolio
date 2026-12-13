import { type NavigateFunction, type NavigateOptions, type To } from "react-router";


let navigateFunction: NavigateFunction | null = null;

export const setNavigate = (
    Navigate: NavigateFunction
): void =>{
    navigateFunction = Navigate
}

class NavigationService {
    navigate(path: To, options?: NavigateOptions):void{
        navigateFunction?.(path, options)
    }

    replace (path: To): void{
        navigateFunction?.(path, {replace:true});
    }

    goBack(): void {
        navigateFunction?.(1);
    }
    go(steps: number): void{
        navigateFunction?.(steps);
    }
}

const navigationService =new  NavigationService();
export default navigationService;