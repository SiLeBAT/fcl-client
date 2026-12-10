export interface SimpleCountsCardRow {
    label: string;
    tooltip: string;
    count: number;
    bracketCount?: number;
}

export interface SimpleCountsCardData {
    title: string;
    rows: SimpleCountsCardRow[];
}

export interface DashboardData {
    showBracketColumn: boolean;
    totalDatasetCardData: SimpleCountsCardData;
    outbreakCardData: SimpleCountsCardData;
}
