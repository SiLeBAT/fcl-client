import { Injectable, OnDestroy } from "@angular/core";
import {
    Router,
    ActivatedRouteSnapshot,
    RouterStateSnapshot,
    RedirectCommand,
} from "@angular/router";
import { AlertService } from "../../shared/services/alert.service";
import { Store, select } from "@ngrx/store";
import * as fromTracing from "../state/tracing.reducers";
import * as tracingSelectors from "@app/tracing/state/tracing.selectors";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: "root",
})
export class ModelIsLoadedGuard implements OnDestroy {
    private componentActive: boolean = true;

    constructor(
        private alertService: AlertService,
        private router: Router,
        private store: Store<fromTracing.State>,
    ) {}

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.store.pipe(
            select(tracingSelectors.selectIsModelLoaded),
            map((isModelLoaded) => {
                if (isModelLoaded) {
                    return true;
                }
                const dataPath = this.router.parseUrl("/data");
                return new RedirectCommand(dataPath, {
                    // skipLocationChange: true,
                });
            }),
        );
    }

    ngOnDestroy() {
        this.componentActive = false;
    }
}
