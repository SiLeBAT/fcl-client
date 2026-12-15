import { Component, Input } from "@angular/core";

@Component({
    selector: "fcl-model-loaded-view",
    templateUrl: "./model-loaded-view.component.html",
    styleUrls: ["./model-loaded-view.component.scss"],
    standalone: false,
})
export class ModelLoadedViewComponent {
    @Input() warnings: string[];
    @Input() filename!: string;

    get hasWarnings(): boolean {
        return this.warnings !== undefined && this.warnings.length > 0;
    }
}
