import {
    Component,
    Output,
    EventEmitter,
    ViewChild,
    ElementRef,
    Input,
} from "@angular/core";
import {
    GraphType,
    MapType,
    TileServer,
    AvailableMaps,
    MapSettings,
} from "./../../../tracing/data.model";
import { Constants } from "./../../../tracing/util/constants";
import { ExampleData } from "../../model/types";

@Component({
    selector: "fcl-actionbar-tracing-view",
    templateUrl: "./actionbar-tracing-view.component.html",
    styleUrls: ["./actionbar-tracing-view.component.scss"],
    standalone: false,
})
export class ActionBarTracingViewComponent {
    @ViewChild("shapeFileInput") shapeFileInput: ElementRef<HTMLInputElement>;

    @Input() graphType = GraphType.GRAPH;
    @Input() mapSettings: MapSettings;
    @Input() hasGisInfo = false;
    @Input() availableMaps: AvailableMaps;

    @Output() toggleRightSidebar = new EventEmitter<void>();
    @Output() loadShapeFile = new EventEmitter<FileList>();
    @Output() saveImage = new EventEmitter();
    @Output() openRoaLayout = new EventEmitter();
    @Output() graphTypeChange = new EventEmitter<GraphType>();
    @Output() mapSettingsChange = new EventEmitter<Partial<MapSettings>>();

    readonly GraphType = GraphType;

    selectedMapOption: string;
    exampleData: ExampleData[] = Constants.EXAMPLE_DATA_FILE_STRUCTURE;

    private updateSelectedMapOption(): void {
        this.selectedMapOption =
            this.mapSettings.mapType === MapType.TILES_ONLY
                ? this.mapSettings.tileServer
                : this.mapSettings.mapType;
    }

    onShapeFileInput(event: any) {
        const fileList: FileList = event.target.files;
        this.loadShapeFile.emit(fileList);
        event.target.value = null;
    }

    onSaveImage() {
        this.saveImage.emit();
    }

    onOpenRoaLayout() {
        this.openRoaLayout.emit();
    }

    onSetGraphType(graphType: GraphType) {
        this.graphTypeChange.emit(graphType);
    }

    onSetMapType(mapType: MapType): void {
        this.mapSettingsChange.emit({ mapType: mapType });
    }

    onSetTileServer(tileServer: TileServer): void {
        this.mapSettingsChange.emit({
            mapType: MapType.TILES_ONLY,
            tileServer: tileServer,
        });
    }

    onSelectShapeFile(): void {
        // this is necessary, otherwise the 'Load Shape File...' option might stay active, when the upload is cancelled
        // pls note: does not work in firefox, as an input doesn't lose focus in firefox in these cases
        // arrow func wrapper here provides the context of 'this' to the method call in the timeout
        setTimeout(() => {
            this.updateSelectedMapOption();
        }, 0);
        this.shapeFileInput.nativeElement.click();
    }

    onToggleRightSideBar() {
        this.toggleRightSidebar.emit();
    }
}
