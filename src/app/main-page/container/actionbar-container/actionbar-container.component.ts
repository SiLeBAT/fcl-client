import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { Store, select } from "@ngrx/store";
import * as fromTracing from "@app/tracing/state/tracing.reducers";
import * as tracingSelectors from "@app/tracing/state/tracing.selectors";
import * as tracingActions from "@app/tracing/state/tracing.actions";
import * as ioActions from "@app/tracing/io/io.actions";
import * as _ from "lodash";
import {
    GraphSettings,
    DataServiceData,
    GraphType,
    MapType,
    DataServiceInputState,
    AvailableMaps,
    MapSettings,
} from "@app/tracing/data.model";
import { DataService } from "./../../../tracing/services/data.service";
import { Utils as UIUtils } from "./../../../tracing/util/ui-utils";
import { Observable, combineLatest } from "rxjs";
import { take, takeWhile } from "rxjs/operators";
import { ExampleData } from "@app/main-page/model/types";
import { MainPageService } from "@app/main-page/services/main-page.service";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import {
    DialogOkCancelComponent,
    DialogOkCancelData,
} from "@app/tracing/dialog/dialog-ok-cancel/dialog-ok-cancel.component";
import { Constants } from "@app/tracing/util/constants";
import { IOService } from "@app/tracing/io/io.service";
import { MAP_CONSTANTS } from "@app/tracing/util/map-constants";
import { ModelInputType } from "../../../tracing/io/model";
import { ActionBarDataViewComponent } from "../../presentation/actionbar-data-view/actionbar-data-view.component";
import { AlertService } from "@app/shared/services/alert.service";

@Component({
    selector: "fcl-actionbar-container",
    templateUrl: "./actionbar-container.component.html",
    styleUrls: ["./actionbar-container.component.scss"],
    standalone: false,
})
export class ActionBarContainerComponent implements OnInit, OnDestroy {
    @ViewChild(ActionBarDataViewComponent)
    dataActionBarComponent: ActionBarDataViewComponent;

    isModelLoaded$ = this.store.select(tracingSelectors.selectIsModelLoaded);
    isTracingViewActive$ = this.store.select(tracingSelectors.getTracingActive);
    mapSettings$ = this.store.select(tracingSelectors.selectMapSettings);
    grapthType$ = this.store.select(tracingSelectors.selectGraphType);

    dataImportHasWarnings$ = this.store.select(
        tracingSelectors.selectImportHasWarnings,
    );

    private graphSettings: GraphSettings;
    hasGisInfo = false;
    availableMaps: AvailableMaps;

    private componentActive: boolean = true;

    get isDataViewActive(): boolean {
        return window.location.href.endsWith("/data");
    }

    constructor(
        private store: Store<fromTracing.State>,
        private mainPageService: MainPageService,
        private dataService: DataService,
        private alertService: AlertService,
        private ioService: IOService,
        public dialog: MatDialog,
    ) {}

    ngOnInit() {
        const graphSettings$: Observable<GraphSettings> = this.store.pipe(
            select(tracingSelectors.getGraphSettings),
        );

        const dataServiceInputState$: Observable<DataServiceInputState> =
            this.store.pipe(
                select(tracingSelectors.selectDataServiceInputState),
            );

        this.availableMaps = {
            tiles: MAP_CONSTANTS.tiles,
            types: [],
            mapTypeLabels: MAP_CONSTANTS.mapTypeLabels,
            tileServerLabels: MAP_CONSTANTS.tileServerLabels,
        };

        combineLatest([graphSettings$, dataServiceInputState$])
            .pipe(takeWhile(() => this.componentActive))
            .subscribe(
                ([graphSettings, dataServiceInputState]) => {
                    this.graphSettings = graphSettings;
                    this.availableMaps.types = this.graphSettings.shapeFileData
                        ? MAP_CONSTANTS.types.filter(
                              (item) => item !== MapType.TILES_ONLY,
                          )
                        : [];

                    const dataServiceData: DataServiceData =
                        this.dataService.getData(dataServiceInputState);
                    this.hasGisInfo = UIUtils.hasVisibleStationsWithGisInfo(
                        dataServiceData.stations,
                    );
                },
                (error) => {
                    throw new Error(`error loading data: ${error}`);
                },
            );
    }

    onSelectModelFileOpenMenu() {
        this.checkConditionsAndLoadFile(() => {
            this.dataActionBarComponent.openSelectModelFileMenu();
        });
    }

    onLoadModelFile({
        fileList,
        type,
    }: {
        fileList: FileList;
        type?: ModelInputType;
    }) {
        this.loadFile(fileList, type);
    }

    onLoadExampleDataFile(exampleData: ExampleData) {
        this.checkConditionsAndLoadFile(() => this.loadFile(exampleData.path));
    }

    onSetGraphType(graphType: GraphType) {
        this.store.dispatch(
            new tracingActions.SetGraphTypeSOA({ graphType: graphType }),
        );
    }

    onSetMapSettings(mapSettings: MapSettings) {
        this.store.dispatch(
            new tracingActions.SetMapSettingsSOA({ mapSettings: mapSettings }),
        );
    }

    onLoadShapeFile(fileList: FileList) {
        this.store.dispatch(
            new ioActions.LoadShapeFileMSA({ dataSource: fileList }),
        );
    }

    onDownloadFile() {
        this.store.dispatch(new ioActions.SaveFclDataMSA());
    }

    onSaveImage() {
        this.mainPageService.onSaveImage();
    }

    onOpenRoaLayout() {
        this.mainPageService.onROALayout();
    }

    onToggleRightSideBar() {
        this.store.dispatch(new tracingActions.ToggleConfigurationSideBarSOA());
    }

    ngOnDestroy() {
        this.componentActive = false;
    }

    private checkConditionsAndLoadFile(loadFun: () => void): void {
        combineLatest([
            this.store.select(tracingSelectors.getFclData),
            this.store.select(tracingSelectors.getLastUnchangedJsonDataExtract),
        ])
            .pipe(
                take(1),
                takeWhile(() => this.componentActive),
            )
            .subscribe(
                ([fclData, lastUnchangedJsonDataExtract]) => {
                    if (_.isEmpty(lastUnchangedJsonDataExtract)) {
                        loadFun();
                    } else {
                        this.ioService
                            .hasDataChanged(
                                fclData,
                                lastUnchangedJsonDataExtract,
                            )
                            .then((dataHasChanged: boolean) => {
                                if (dataHasChanged) {
                                    this.getModelname().then((modelName) => {
                                        const dialogRef: MatDialogRef<
                                            DialogOkCancelComponent,
                                            any
                                        > =
                                            this.openConfirmDiscardChangesDialog(
                                                modelName!,
                                            );

                                        if (dialogRef !== null) {
                                            dialogRef
                                                .afterClosed()
                                                // eslint-disable-next-line rxjs/no-nested-subscribe
                                                .subscribe((result) => {
                                                    if (
                                                        result ===
                                                        Constants.DIALOG_OK
                                                    ) {
                                                        loadFun();
                                                    }
                                                });
                                        }
                                    });
                                } else {
                                    loadFun();
                                }
                            });
                    }
                },
                (error) => {
                    throw new Error(
                        `error checking conditions and loading data file: ${error}`,
                    );
                },
            );
    }

    private loadFile(dataSource: string | FileList, type?: ModelInputType) {
        this.store.dispatch(
            new ioActions.LoadFclDataMSA({
                dataSource: dataSource,
                type: type,
            }),
        );
    }

    private async getModelname(): Promise<string | null> {
        return this.store
            .pipe(select(tracingSelectors.selectModelName), take(1))
            .toPromise();
    }

    private openConfirmDiscardChangesDialog(
        modelName: string,
    ): MatDialogRef<DialogOkCancelComponent, any> {
        const dialogData: DialogOkCancelData = {
            title: "Save / Discard Data Changes?",
            // content1: `Do you want to save the changes you made to "${this.dataActionBarComponent.getFileNameWoExt()}" ?`,
            content1: `Do you want to save the changes you made to "${modelName}" ?`,
            content2: "Your changes will be lost, if you do not save them.",
            cancel: Constants.DIALOG_CANCEL,
            ok: Constants.DIALOG_DONT_SAVE,
        };
        const dialogRef: MatDialogRef<DialogOkCancelComponent, any> =
            this.dialog.open(DialogOkCancelComponent, {
                closeOnNavigation: true,
                data: dialogData,
            });

        return dialogRef;
    }
}
