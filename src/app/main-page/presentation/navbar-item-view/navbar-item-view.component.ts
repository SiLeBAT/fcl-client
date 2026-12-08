import { Component, Input } from "@angular/core";
import { NavBarItem } from "@app/main-page/model/types";

@Component({
    selector: "fcl-navbar-item-view",
    templateUrl: "./navbar-item-view.component.html",
    styleUrls: ["./navbar-item-view.component.scss"],
    standalone: false,
})
export class NavBarItemViewComponent {
    @Input() item: NavBarItem;
}
