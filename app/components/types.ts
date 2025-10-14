export type ControlBarTool =
    | "grab"
    | "pointer"
    | "undo"
    | "redo"
    | "zoom-in"
    | "zoom-out"
    | "recenter";

export type SidebarSection = {
    title: string;
    items: SidebarItem[];
};

export type SidebarItem = {
    label: string;
    displayTitle?: string;
    icon?: React.ReactNode;
};

export type NodeKind =
    | "agent"
    | "note"
    | "audio-in"
    | "if-else"
    | "loop"
    | "wait"
    | "transform"
    | "state"
    | "context"
    | "browser"
    | "code"
    | "email"
    | "lane";

export type CanvasNode = {
    id: string;
    displayData: {
        kind: string;
        title: string;
        bgColor?: string;
        textColor?: string;
        icon?: React.ReactNode;
    };
    x: number; // left position
    y: number; // top position
    width: number;
    height: number;
};

export type CanvasConnection = {
    id: string;
    from: string; // node id
    to: string; // node id
};
