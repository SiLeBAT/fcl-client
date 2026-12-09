import { Component } from "@angular/core";
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";

@Component({
    selector: "fcl-root",
    templateUrl: "./app.component.html",
    standalone: false,
})
export class AppComponent {
    constructor(iconRegistry: MatIconRegistry, sanitizer: DomSanitizer) {
        iconRegistry.addSvgIcon(
            "fcl-tracing-tab",
            sanitizer.bypassSecurityTrustResourceUrl(
                "/assets/icons/fcl-tracing-tab.svg",
            ),
        );
        // Disables all default context menus in webapp
        document.oncontextmenu = (e) => e.preventDefault();
    }
}
