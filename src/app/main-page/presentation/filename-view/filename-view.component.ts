import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";

@Component({
    selector: "fcl-filename-view",
    templateUrl: "./filename-view.component.html",
    styleUrls: ["./filename-view.component.scss"],
    standalone: false,
})
export class FilenameViewComponent implements OnChanges {
    @Input() fileName: string;

    fileNameSuffix: string;
    fileNameWithoutSuffix: string;

    ngOnChanges(changes: SimpleChanges): void {
        this.fileNameSuffix = "";
        this.fileNameWithoutSuffix = this.fileName;
        if (this.fileName) {
            const regex = /^(?<name>.*[^\.]+.*)(?<suffix>\.[^\.]+)$/;
            const match = this.fileName.match(regex);
            if (match) {
                this.fileNameWithoutSuffix = match.groups?.name ?? "";
                this.fileNameSuffix = match.groups?.suffix ?? "";
            }
        }
    }
}
