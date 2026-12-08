import {
    Component,
    Output,
    EventEmitter,
    ViewChild,
    ElementRef,
    Input,
} from "@angular/core";
import { Constants } from "./../../../tracing/util/constants";
import { ExampleData } from "../../model/types";
import { FILE_INPUT_ELEMENT_SETTINGS } from "../../../main-page/consts/consts";
import { MatMenuTrigger } from "@angular/material/menu";
import { ModelInputType } from "../../../tracing/io/model";
import { isElementOf } from "@app/tracing/util/non-ui-utils";

const MODEL_INPUT_TYPE_ATTR = "data-fcl-modelinputtype";

@Component({
    selector: "fcl-actionbar-data-view",
    templateUrl: "./actionbar-data-view.component.html",
    styleUrls: ["./actionbar-data-view.component.scss"],
    standalone: false,
})
export class ActionBarDataViewComponent {
    @ViewChild("modelFileInput") modelFileInput: ElementRef<HTMLInputElement>;
    @ViewChild("openUploadMenu") openUploadMenuTrigger: MatMenuTrigger;

    @Input() isModelLoaded: boolean;

    @Output() loadModelFile = new EventEmitter<{
        fileList: FileList;
        type?: ModelInputType;
    }>();

    @Output() selectModelFile = new EventEmitter<ModelInputType>();
    @Output() selectModelFileOpenMenu = new EventEmitter<void>();
    @Output() loadExampleDataFile = new EventEmitter<ExampleData>();
    @Output() downloadFile = new EventEmitter<string>();

    exampleData: ExampleData[] = Constants.EXAMPLE_DATA_FILE_STRUCTURE;

    openSelectModelFileMenu() {
        this.openUploadMenuTrigger.openMenu();
    }

    onSelectModelFileOpenMenu(event) {
        // prevent menu from opening, before we check if data has been loaded and altered
        event.stopPropagation();
        this.selectModelFileOpenMenu.emit();
    }

    onModelFileInput(event: any) {
        const modelInputTypes = Object.keys(
            FILE_INPUT_ELEMENT_SETTINGS,
        ) as ModelInputType[];
        const providedType = this.modelFileInput.nativeElement.getAttribute(
            MODEL_INPUT_TYPE_ATTR,
        );
        const modelInputType = isElementOf(providedType, modelInputTypes)
            ? providedType
            : undefined;
        const fileList: FileList = event.target.files;
        this.loadModelFile.emit({ fileList: fileList, type: modelInputType });
        event.target.value = null;
    }

    onSelectModelFile(type: ModelInputType) {
        this.modelFileInput.nativeElement.accept =
            FILE_INPUT_ELEMENT_SETTINGS[type].accept;

        // here we use an attribute instead of a variable
        // because we can use this mechanism for external manipulation (cypress test)
        this.modelFileInput.nativeElement.setAttribute(
            MODEL_INPUT_TYPE_ATTR,
            type,
        );

        this.modelFileInput.nativeElement.click();
    }

    onLoadExampleDataFile(exampleData: ExampleData) {
        this.loadExampleDataFile.emit(exampleData);
    }

    onDownloadDataFile() {
        this.downloadFile.emit();
    }
}
