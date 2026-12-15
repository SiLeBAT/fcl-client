import { NgModule } from "@angular/core";
import { Routes, RouterModule, mapToCanActivate } from "@angular/router";

import { AuthGuard } from "./../user/guards/auth.guard";
import { MainTracingComponent } from "./components/main-tracing.component";
import { environment } from "./../../environments/environment";
import { ModelIsLoadedGuard } from "./guards/model-is-loaded.guard";
import { DashboardContainerComponent } from "./dashboard/components/dashboard-container/dashboard-container.component";
import { DataViewContainerComponent } from "./dataview/components/dataview-container/dataview-container.component";

const tracingRoutes: Routes = [
    {
        path: "tracing",
        component: MainTracingComponent,
        canActivate: environment.serverless
            ? mapToCanActivate([ModelIsLoadedGuard])
            : mapToCanActivate([AuthGuard, ModelIsLoadedGuard]),
    },
    {
        path: "dashboard",
        component: DashboardContainerComponent,
        canActivate: environment.serverless
            ? mapToCanActivate([ModelIsLoadedGuard])
            : mapToCanActivate([AuthGuard, ModelIsLoadedGuard]),
    },
    {
        path: "data",
        component: DataViewContainerComponent,
        canActivate: environment.serverless
            ? undefined
            : mapToCanActivate([AuthGuard]),
    },
];

@NgModule({
    imports: [RouterModule.forChild(tracingRoutes)],
    exports: [RouterModule],
})
export class TracingRoutingModule {}
