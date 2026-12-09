import { Injectable } from "@angular/core";
import { SharedGraphState } from "../data.model";
import { GraphService } from "../graph/graph.service";
import * as _ from "lodash";
import { DashboardData } from "./data.model";

function count<T>(arr: T[], predicate: (v: T) => boolean): number {
    return arr.reduce((pV, cV) => pV + (predicate(cV) ? 1 : 0), 0);
}

@Injectable({
    providedIn: "root",
})
export class DashboardService {
    private lastState = {
        tracingPropsUpdatedFlag: {},
        edgeDataFlag: {},
    };

    private lastData: DashboardData;

    constructor(private graphService: GraphService) {}

    getDashboardData(state: SharedGraphState): DashboardData {
        const graphData = this.graphService.getData(state);
        if (
            graphData.tracingPropsUpdatedFlag !==
            this.lastState.tracingPropsUpdatedFlag
        ) {
            const mergedDeliveries = new Set(
                graphData.edgeData
                    .map((e) => (e.deliveries.length > 1 ? e.deliveries : []))
                    .flat(2),
            );
            const rawStationCount = state.fclElements.stations.length;
            const rawDeliveryCount = state.fclElements.deliveries.length;
            const outbreakStationCount = count(
                graphData.stations,
                (s) => s.outbreak && !s.invisible && !s.contained,
            );
            const outbreakMemberStationCount = count(
                graphData.stations,
                (s) => s.outbreak && !s.invisible && s.contained,
            );
            const outbreakDeliveryCount = count(
                graphData.deliveries,
                (d) => d.outbreak && !d.invisible && !mergedDeliveries.has(d),
            );
            const outbreakMergedDeliveryCount = count(
                graphData.deliveries,
                (d) => d.outbreak && !d.invisible && mergedDeliveries.has(d),
            );

            const newData: DashboardData = {
                showBracketColumn:
                    outbreakMemberStationCount > 0 ||
                    outbreakMergedDeliveryCount > 0,
                totalDatasetCardData: {
                    title: "Total dataset",
                    rows: [
                        {
                            label: "Stations",
                            count: rawStationCount,
                            countTooltip:
                                "Total number of stations in the dataset.",
                        },
                        {
                            label: "Deliveries",
                            count: rawDeliveryCount,
                            countTooltip:
                                "Total number of deliveries in the dataset.",
                        },
                    ],
                },
                outbreakCardData: {
                    title: "Marked as outbreak",
                    rows: [
                        {
                            label: "Stations",
                            count: outbreakStationCount,
                            countTooltip:
                                "Total number of stations marked as outbreak.",
                            bracketCount: outbreakMemberStationCount,
                            bracketCountTooltip:
                                "The number in brackets represents stations marked as outbreak which are in metastations and thus not visible.",
                        },
                        {
                            label: "Deliveries",
                            count: outbreakDeliveryCount,
                            countTooltip:
                                "Total number of deliveries marked as outbreak.",
                            bracketCount: outbreakMemberStationCount,
                            bracketCountTooltip:
                                "The number in brackets represents deliveries marked as outbreak which are merged and thus not visible.",
                        },
                    ],
                },
            };
            this.lastData = newData;
        }
        return this.lastData;
    }
}
