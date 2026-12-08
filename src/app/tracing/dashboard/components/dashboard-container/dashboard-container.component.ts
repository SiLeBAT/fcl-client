import { Component, OnDestroy, OnInit } from "@angular/core";
import { select, Store } from "@ngrx/store";
import * as fromTracing from "../../../state/tracing.reducers";
import * as tracingSelectors from "../../../state/tracing.selectors";
import * as _ from "lodash";
import { map, takeWhile } from "rxjs/operators";
import { DashboardService } from "../../dashboard.service";
import {
    DashboardData,
    SimpleCountsCardData,
    SimpleCountsCardRow,
} from "../../data.model";
import { SharedGraphState } from "@app/tracing/data.model";

@Component({
    selector: "fcl-dashboard-container",
    templateUrl: "./dashboard-container.component.html",
    styleUrls: ["./dashboard-container.component.scss"],
    standalone: false,
})
export class DashboardContainerComponent implements OnInit, OnDestroy {
    private componentActive: boolean = true;
    dashboardData: DashboardData;

    // simpleCountCardsData: SimpleCountsCardData[] = [];

    // get showSimpleCountsCardBracketColumn(): boolean {
    //     if (!this.dashboardData) {
    //         return false;
    //     }
    //     return this.dashboardData.simpleCountsCardData.some((x) => x.rows.some(r => r.bracketCount !== undefined && r.bracketCount > 0));
    // }

    constructor(
        private store: Store<fromTracing.State>,
        private dashboardService: DashboardService,
    ) {}

    ngOnInit() {
        this.store
            .pipe(
                select(tracingSelectors.selectSharedGraphState),
                takeWhile(() => this.componentActive),
            )
            .subscribe(
                (dashboardState) => {
                    this.applyState(dashboardState);
                },
                (error) => {
                    throw new Error(`error loading data: ${error}`);
                },
            );
    }

    private applyState(state: SharedGraphState): void {
        this.dashboardData = this.dashboardService.getDashboardData(state);
    }

    ngOnDestroy(): void {
        this.componentActive = false;
    }
}
