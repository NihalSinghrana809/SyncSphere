import {DashboardView} from "./DashboardView";
import type {DashboardViewProps} from "./DashboardView";

export type DashboardPageProps=DashboardViewProps;

export const DashboardPage=(props:DashboardPageProps)=><DashboardView {...props}/>;

export default DashboardPage;
