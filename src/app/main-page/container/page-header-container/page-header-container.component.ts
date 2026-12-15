import { Component } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { Store, select } from "@ngrx/store";
import { map } from "rxjs/operators";
import * as fromTracing from "../../../tracing/state/tracing.reducers";
import * as TracingSelectors from "../../../tracing/state/tracing.selectors";
import * as fromUser from "../../../user/state/user.reducer";
import { ActivatedRoute } from "@angular/router";

@Component({
    selector: "fcl-page-header-container",
    templateUrl: "./page-header-container.component.html",
    styleUrls: ["./page-header-container.component.scss"],
    standalone: false,
})
export class PageHeaderContainerComponent {
    appName = environment.appName;

    isModelLoaded$ = this.store.select(TracingSelectors.selectIsModelLoaded);
    fileName$ = this.store.select(TracingSelectors.selectSourceFileName);
    importWarningsExist$ = this.store.select(
        TracingSelectors.selectImportHasWarnings,
    );

    isReportAvailable$ = this.store.pipe(
        select(TracingSelectors.getVisioReport),
        map((report) => report != null),
    );

    currentUser$ = this.store.pipe(select(fromUser.getCurrentUser));

    isUserAuthorized$ = this.currentUser$.pipe(
        map((currentUser) => currentUser != null || this.isServerLess),
    );

    get isDataViewActive(): boolean {
        const path = window.location.href;

        return path.endsWith("/data");
    }

    get isActionBarActive(): boolean {
        const path = window.location.href;
        return path.endsWith("/data") || path.endsWith("/tracing");
    }

    private get isServerLess(): boolean {
        return environment.serverless;
    }

    constructor(
        private store: Store<fromTracing.State>,
        private route: ActivatedRoute,
    ) {}
}
