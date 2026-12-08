import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";
import { NavBarItem } from "@app/main-page/model/types";

@Component({
    selector: "fcl-navbar-view",
    templateUrl: "./navbar-view.component.html",
    styleUrls: ["./navbar-view.component.scss"],
    standalone: false,
})
export class NavBarViewComponent implements OnChanges {
    @Input() isModelLoaded: boolean;
    @Input() isReportAvailable: boolean;
    @Input() isTracingViewActive: boolean;
    @Input() isDataViewActive: boolean;
    @Input() isDashboardViewActive: boolean;
    @Input() isReportViewActive: boolean;

    navbarItems: NavBarItem[] = [];

    ngOnChanges(changes: SimpleChanges): void {
        this.navbarItems = this.createNavbarItems();
    }

    private createNavbarItems(): NavBarItem[] {
        return [
            {
                label: "Data",
                disabled: false,
                icon: "storage",
                link: "/data",
            },
            {
                label: "Tracing View",
                disabled: !this.isModelLoaded,
                svg: "fcl-tracing-tab",
                link: "/tracing",
            },
            {
                label: "Dashboard",
                disabled: !this.isModelLoaded,
                icon: "bar_chart",
                link: "/dashboard",
            },
            {
                label: "Report View",
                disabled: !this.isModelLoaded,
                icon: "feed",
                link: "/graph-editor",
            },
        ];
    }
}
