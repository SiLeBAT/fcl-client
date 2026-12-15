import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import * as fromTracing from "../../../state/tracing.reducers";
import * as tracingSelectors from "../../../state/tracing.selectors";
import * as _ from "lodash";

@Component({
    selector: "fcl-dataview-container",
    templateUrl: "./dataview-container.component.html",
    styleUrls: ["./dataview-container.component.scss"],
    standalone: false,
})
export class DataViewContainerComponent {
    isModelLoaded$ = this.store.select(tracingSelectors.selectIsModelLoaded);
    isModelLoading$ = this.store.select(tracingSelectors.selectIsModelLoading);
    importWarnings$ = this.store.select(tracingSelectors.selectImportWarnings);
    filename$ = this.store.select(tracingSelectors.selectSourceFileName);

    constructor(private store: Store<fromTracing.State>) {}
}
