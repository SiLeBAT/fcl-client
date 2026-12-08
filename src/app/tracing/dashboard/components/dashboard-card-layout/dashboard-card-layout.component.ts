import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";

@Component({
    selector: "fcl-dashboard-card-layout",
    templateUrl: "./dashboard-card-layout.component.html",
    styleUrls: ["./dashboard-card-layout.component.scss"],
    standalone: false,
})
export class DashboardCardLayoutComponent implements OnChanges {
    @Input() cardTitle: string;
    @Input() collapsible = false;

    collapsed = false;

    titleLines: string[] = [];

    ngOnChanges(changes: SimpleChanges): void {
        this.titleLines = [];
        if (this.cardTitle !== undefined) {
            this.titleLines = this.cardTitle.split("\\n");
        }
    }
}
