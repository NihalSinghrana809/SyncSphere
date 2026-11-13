import {DashboardView} from "../components/dashboard/DashboardView";
import type {DashboardViewProps} from "../components/dashboard/DashboardView";

export type DashboardPageProps=DashboardViewProps;

export const DashboardPage=(props:DashboardPageProps)=><DashboardView {...props}/>;

export default DashboardPage;
