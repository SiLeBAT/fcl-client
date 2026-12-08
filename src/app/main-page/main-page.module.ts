import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ScrollbarHelper } from "@siemens/ngx-datatable";

import { SharedModule } from "./../shared/shared.module";
import { MainPageRoutingModule } from "./main-page.routing.module";
import { MainPageComponent } from "./presentation/main-page/main-page.component";
import { TracingModule } from "../tracing/tracing.module";
import { GraphEditorModule } from "../graph-editor/graph-editor.module";
import { PageHeaderContainerComponent } from "./container/page-header-container/page-header-container.component";
import { PageBodyContainerComponent } from "./container/page-body-container/page-body-container.component";
import { PageFooterContainerComponent } from "./container/page-footer-container/page-footer-container.component";
import { PageFooterComponent } from "./presentation/page-footer/page-footer.component";
import { PageBodyComponent } from "./presentation/page-body/page-body.component";
import { AvatarContainerComponent } from "./container/avatar-container/avatar-container.component";
import { AvatarComponent } from "./presentation/avatar/avatar.component";
import { MainEntryHeaderComponent } from "./presentation/main-entry-header/main-entry-header.component";
// import { DashboardContainerComponent } from "./container/dashboard-container/dashboard-container.component";
// import { DashboardComponent } from "./presentation/dashboard/dashboard.component";
import { ExampleMenuComponent } from "./presentation/example-menu/example-menu.component";
import { DialogOkCancelComponent } from "../tracing/dialog/dialog-ok-cancel/dialog-ok-cancel.component";
import { StoreModule } from "@ngrx/store";
import { STATE_SLICE_NAME, reducer } from "./state/main-page.reducer";
import { LastChangeDisplayComponent } from "./presentation/last-change-display/last-change-display.component";
import { ContentModule } from "./../content/content.module";
import { NavBarViewComponent } from "./presentation/navbar-view/navbar-view.component";
import { TitleViewComponent } from "./presentation/title-view/title-view.component";
import { NavBarItemViewComponent } from "./presentation/navbar-item-view/navbar-item-view.component";
import { ActionBarDataViewComponent } from "./presentation/actionbar-data-view/actionbar-data-view.component";
import { ActionBarTracingViewComponent } from "./presentation/actionbar-tracing-view/actionbar-tracing-view.component";
import { ActionBarContainerComponent } from "./container/actionbar-container/actionbar-container.component";
import { FilenameViewComponent } from "./presentation/filename-view/filename-view.component";

@NgModule({
    imports: [
        CommonModule,
        MainPageRoutingModule,
        SharedModule,
        TracingModule,
        ContentModule,
        GraphEditorModule,
        StoreModule.forFeature(STATE_SLICE_NAME, reducer),
    ],
    declarations: [
        MainPageComponent,
        PageHeaderContainerComponent,
        PageBodyContainerComponent,
        PageFooterContainerComponent,
        PageFooterComponent,
        PageBodyComponent,
        AvatarContainerComponent,
        AvatarComponent,
        MainEntryHeaderComponent,
        // DashboardContainerComponent,
        // DashboardComponent,
        LastChangeDisplayComponent,
        ExampleMenuComponent,
        DialogOkCancelComponent,
        NavBarViewComponent,
        TitleViewComponent,
        NavBarItemViewComponent,
        ActionBarContainerComponent,
        ActionBarDataViewComponent,
        ActionBarTracingViewComponent,
        FilenameViewComponent,
    ],
    providers: [ScrollbarHelper],
    exports: [MainPageComponent, MainEntryHeaderComponent],
})
export class MainPageModule {}
