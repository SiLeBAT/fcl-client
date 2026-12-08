export interface ExampleData {
    name: string;
    path: string;
    children?: ExampleData[];
}

export interface NavBarItem {
    label: string;
    icon: string;
    disabled: boolean;
    link: string;
    tooltip?: string;
}
