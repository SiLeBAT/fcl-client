import { Component, Input } from "@angular/core";

@Component({
    selector: "fcl-title-view",
    templateUrl: "./title-view.component.html",
    standalone: false,
})
export class TitleViewComponent {
    @Input() appName: string;
}
