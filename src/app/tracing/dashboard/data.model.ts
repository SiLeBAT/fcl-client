export interface SimpleCountsCardRow {
    label: string;
    count: number;
    countTooltip: string;
    bracketCount?: number;
    bracketCountTooltip?: string;
}

export interface SimpleCountsCardData {
    title: string;
    rows: SimpleCountsCardRow[];
}

export interface DashboardData {
    // simpleCountsCardData: SimpleCountsCardData[];
    showBracketColumn: boolean;
    totalDatasetCardData: SimpleCountsCardData;
    outbreakCardData: SimpleCountsCardData;
    // rawStationCount: number;
    // rawDeliveryCount: number;
    // outbreakStationCount: number;
    // outbreakMemberStationCount: number;
    // outbreakDeliveryCount: number;
    // outbreakMergedDeliveryCount: number;
}
