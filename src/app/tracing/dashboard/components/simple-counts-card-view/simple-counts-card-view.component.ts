import { Component, Input } from "@angular/core";
import * as _ from "lodash";
import { SimpleCountsCardRow } from "../../data.model";

@Component({
    selector: "fcl-simple-counts-card-view",
    templateUrl: "./simple-counts-card-view.component.html",
    styleUrls: ["./simple-counts-card-view.component.scss"],
    standalone: false,
})
export class SimpleCountsCardViewComponent {
    @Input() cardTitle: string;
    @Input() rows: SimpleCountsCardRow[] = [];
    @Input() showBracketColumn = true;
    @Input() usePrimaryBackground = false;
}
