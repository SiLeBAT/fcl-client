import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import * as fromTracing from "../../state/tracing.reducers";
import * as tracingSelectors from "../../state/tracing.selectors";
import * as _ from "lodash";

@Component({
    selector: "fcl-dataview",
    templateUrl: "./dataview.component.html",
    styleUrls: ["./dataview.component.scss"],
    standalone: false,
})
export class DataViewComponent {
    isModelLoaded$ = this.store.select(tracingSelectors.selectIsModelLoaded);
    isModelLoading$ = this.store.select(tracingSelectors.selectIsModelLoading);

    constructor(private store: Store<fromTracing.State>) {}
}
