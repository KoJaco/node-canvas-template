import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import ReactFlow, {
    Background,
    useEdgesState,
    useNodesState,
    addEdge,
    useReactFlow,
    Handle,
    Position,
    type NodeProps,
    type Node,
    type Edge,
    type OnConnectStartParams,
    type NodeChange,
} from "reactflow";
import { NodeResizer } from "@reactflow/node-resizer";
import "@reactflow/node-resizer/dist/style.css";
import "reactflow/dist/style.css";
import { NodeCard } from "./NodeCard";
import type { NodeKind } from "./types";
import {
    AudioLinesIcon,
    SparklesIcon,
    StickyNoteIcon,
    SquareIcon,
    LaptopMinimalIcon,
    CodeIcon,
    MailIcon,
    BracesIcon,
    RepeatIcon,
    ClockIcon,
    MergeIcon,
    ActivityIcon,
    CombineIcon,
    TrashIcon,
    DeleteIcon,
    XIcon,
} from "lucide-react";

// Default style for all edges
const DEFAULT_EDGE_STYLE: React.CSSProperties = {
    stroke: "rgb(99 102 241)",
    strokeWidth: 2,
    zIndex: 100,
};

const START_NODE_ID = "audio-in";

// Map sidebar icon keys to lucide icons
function iconFromKey(key?: string): React.ReactNode | undefined {
    switch (key) {
        case "agent":
            return (
                <div className="bg-emerald-400 p-1 rounded-md">
                    <SparklesIcon className="w-3 h-3 text-foreground" />
                </div>
            );
        case "note":
            return (
                <div className="bg-gray-400 p-1 rounded-md">
                    <StickyNoteIcon className="w-3 h-3 text-gray-950" />
                </div>
            );
        case "end":
            return (
                <div className="bg-red-400 p-1 rounded-md">
                    <SquareIcon className="w-3 h-3 text-red-950" />
                </div>
            );

        case "browser":
            return (
                <div className="bg-yellow-400 p-1 rounded-md">
                    <LaptopMinimalIcon className="w-3 h-3 text-yellow-950" />
                </div>
            );
        case "code runner":
            return (
                <div className="bg-yellow-400 p-1 rounded-md">
                    <CodeIcon className="w-3 h-3 text-yellow-950" />
                </div>
            );
        case "email":
            return (
                <div className="bg-yellow-400 p-1 rounded-md">
                    <MailIcon className="w-3 h-3 text-yellow-950" />
                </div>
            );
        case "if-else":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <BracesIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        case "loop":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <RepeatIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        case "wait":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <ClockIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        case "transform":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <MergeIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        case "state":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <ActivityIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        case "context":
            return (
                <div className="bg-orange-400 p-1 rounded-md">
                    <CombineIcon className="w-3 h-3 text-orange-950" />
                </div>
            );
        default:
            return undefined;
    }
}

type ControlTool = "grab" | "pointer";

function NodeRF({ id, data, selected }: NodeProps) {
    // Reuse NodeCard visuals; React Flow handles dragging/position
    return (
        <div
            style={{ width: 180, height: 90, position: "relative" }}
            data-node-id={id}
            className="group"
        >
            <NodeCard
                node={{
                    id,
                    displayData: {
                        kind: data.kind,
                        title: data.title,
                        bgColor: data.bgColor,
                        textColor: data.textColor,
                        icon: data.icon,
                    },
                    x: 0,
                    y: 0,
                    width: 180,
                    height: 90,
                }}
                isSelected={!!selected}
                onPointerDown={() => {}}
            />
            {data.kind !== "note" && (
                <>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="left"
                        style={{
                            width: 8,
                            height: 8,
                            backgroundColor: "rgb(99 102 241)",
                            borderColor: "rgb(99 102 241)",
                            zIndex: 100,
                        }}
                        className="group-hover:opacity-100 opacity-0"
                    />
                    <Handle
                        type="source"
                        position={Position.Right}
                        id="right"
                        style={{
                            width: 8,
                            height: 8,
                            backgroundColor: "rgb(99 102 241)",
                            borderColor: "rgb(99 102 241)",
                            zIndex: 100,
                        }}
                        className="group-hover:opacity-100 opacity-0"
                    />
                </>
            )}
        </div>
    );
}

// Lane node: resizable background band with a label
function LaneRF({ id, data, selected }: NodeProps) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
            }}
            className="flex relative -z-10 border-r border-l border-foreground items-center px-4 relative"
        >
            <NodeResizer
                isVisible={!!selected}
                minWidth={40}
                minHeight={40}
                handleStyle={{
                    borderColor: "rgb(148 163 184)",
                    width: 8,
                    height: 8,
                }}
                lineStyle={{ borderColor: "rgba(148,163,184,0.6)" }}
            />
            <div className="text-xs absolute -rotate-90 top-2 -left-[30px] font-semibold uppercase tracking-wide text-foreground/80">
                {data?.title ?? "Lane"}
            </div>
        </div>
    );
}

function IfElseRF({ id, data, selected }: NodeProps) {
    const rf = useReactFlow();
    const branches: number[] = Array.isArray(data?.branches)
        ? (data.branches as number[])
        : [0];
    const titles: Record<number, string> = (data?.branchTitles || {}) as Record<
        number,
        string
    >;

    function updateNodeData(partial: any) {
        rf.setNodes((nds) =>
            nds.map((n) =>
                n.id === id ? { ...n, data: { ...n.data, ...partial } } : n
            )
        );
    }

    function addBranch() {
        const nextIndex = branches.length === 0 ? 0 : Math.max(...branches) + 1;
        updateNodeData({ branches: [...branches, nextIndex] });
    }

    function removeBranch(index: number) {
        const remaining = branches.filter((b) => b !== index);
        const nextTitles = { ...titles } as any;
        delete nextTitles[index];
        updateNodeData({ branches: remaining, branchTitles: nextTitles });
    }

    return (
        <div
            style={{ width: 220, minHeight: 120 }}
            className="group/card relative rounded-xl border border-foreground/25 bg-card shadow-sm"
        >
            <div className="flex items-center justify-between px-3 py-2 border-b border-foreground/25">
                <div className="flex items-center gap-2">
                    <div className="bg-orange-400 p-1 rounded-md">
                        <BracesIcon className="w-3 h-3 text-orange-950" />
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-foreground">
                        If / Else
                    </div>
                </div>
            </div>
            <div className="p-2 flex flex-col">
                {branches.map((b, idx) => (
                    <div
                        key={b}
                        className="group relative flex items-center gap-2 py-1"
                    >
                        <Handle
                            type="source"
                            position={Position.Right}
                            id={`out-${b}`}
                            className="group-hover:opacity-100 opacity-0"
                            style={{
                                width: 8,
                                height: 8,
                                backgroundColor: "rgb(99 102 241)",
                                borderColor: "rgb(99 102 241)",
                                zIndex: 100,
                            }}
                        />
                        <div className="flex flex-col w-full">
                            <div className="w-full flex text-foreground text-xs p-1 rounded-md border border-foreground/25 bg-background">
                                <input
                                    id={`clause-${b}`}
                                    className="w-full focus-within:outline-none"
                                    placeholder={`${idx > 0 && idx === branches.length - 1 ? "Else" : "Condition"}`}
                                    value={titles[b] ?? ""}
                                    onChange={(e) =>
                                        updateNodeData({
                                            branchTitles: {
                                                ...titles,
                                                [b]: e.target.value,
                                            },
                                        })
                                    }
                                    disabled={
                                        idx > 0 && idx === branches.length - 1
                                    }
                                />
                                {idx > 0 && (
                                    <button
                                        className="text-xs hover:text-foreground text-foreground/50"
                                        onClick={() => removeBranch(b)}
                                        title="Remove branch"
                                    >
                                        <XIcon className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <Handle
                type="target"
                position={Position.Left}
                id="in"
                style={{
                    width: 8,
                    height: 8,
                    backgroundColor: "rgb(99 102 241)",
                    borderColor: "rgb(99 102 241)",
                    zIndex: 100,
                }}
                className="group-hover/card:opacity-100 opacity-0"
            />
            <div className="flex w-full justify-end p-2">
                <button
                    className="text-xs hover:text-foreground text-foreground/50 px-2 py-1"
                    onClick={addBranch}
                >
                    Add else +
                </button>
            </div>
        </div>
    );
}

const nodeTypes = { card: NodeRF, lane: LaneRF, ifelse: IfElseRF } as const;

export function FlowCanvas({
    tool = "pointer",
    onRequestRecenterRef,
    onRequestZoomRef,
}: {
    tool?: ControlTool;
    onRequestRecenterRef?: (fn: () => void) => void;
    onRequestZoomRef?: (api: {
        zoomIn: () => void;
        zoomOut: () => void;
    }) => void;
}) {
    const initialNodes = useMemo(
        () => [
            {
                id: START_NODE_ID,
                type: "card",
                data: {
                    title: "Audio In",
                    kind: "audio-in",
                    bgColor: "bg-primary",
                    textColor: "primary-foreground",
                    icon: (
                        <div className="bg-primary p-1 rounded-md">
                            <AudioLinesIcon className="w-3 h-3 text-primary-foreground" />
                        </div>
                    ),
                },
                position: { x: 280, y: 180 },
                width: 180,
                height: 90,
                deletable: false,
            },
        ],
        []
    );

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes as any);
    const [edges, setEdges, onEdgesChange] = useEdgesState([] as any);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
    const newIds = useRef({ node: 3, edge: 2 });
    const connectFromRef = useRef<OnConnectStartParams | null>(null);

    const rf = useReactFlow();

    useEffect(() => {
        onRequestRecenterRef?.(() =>
            rf.fitView({ duration: 300, padding: 0.2 })
        );
    }, [onRequestRecenterRef, rf]);

    useEffect(() => {
        onRequestZoomRef?.({
            zoomIn: () => rf.zoomIn({ duration: 150 }),
            zoomOut: () => rf.zoomOut({ duration: 150 }),
        });
    }, [onRequestZoomRef, rf]);

    // memoized type maps to avoid re-creation warnings
    const nodeTypesMemo = useMemo(() => nodeTypes, []);

    // Prevent deletion of the start node by filtering out remove changes
    const handleNodesChange = useCallback(
        (changes: NodeChange[]) => {
            const filtered = changes.filter(
                (c) => !(c.type === "remove" && (c as any).id === START_NODE_ID)
            );
            onNodesChange(filtered);
        },
        [onNodesChange]
    );

    // Track rewiring start
    const onConnectStart = useCallback(
        (_: any, params: OnConnectStartParams) => {
            connectFromRef.current = params;
        },
        []
    );

    const onConnectEnd = useCallback(() => {
        connectFromRef.current = null;
    }, []);

    const onConnect = useCallback(
        (params: any) => {
            const start = connectFromRef.current;
            if (start) {
                setEdges((eds) => {
                    const idx = eds.findIndex((e) =>
                        start.handleType === "source"
                            ? e.source === start.nodeId &&
                              e.sourceHandle === start.handleId
                            : e.target === start.nodeId &&
                              e.targetHandle === start.handleId
                    );
                    if (idx !== -1) {
                        const updated = [...eds];
                        const existing = { ...updated[idx] } as Edge;
                        if (start.handleType === "source") {
                            existing.target = params.target!;
                            existing.targetHandle = params.targetHandle;
                        } else {
                            existing.source = params.source!;
                            existing.sourceHandle = params.sourceHandle;
                        }
                        // Ensure style is applied
                        if (!existing.style)
                            existing.style = DEFAULT_EDGE_STYLE;
                        updated[idx] = existing as any;
                        return updated;
                    }
                    // Fall back to creating a new edge with default style
                    return addEdge(
                        { ...params, style: DEFAULT_EDGE_STYLE },
                        eds
                    );
                });
                connectFromRef.current = null;
                return;
            }
            // Default create with style
            setEdges((eds) =>
                addEdge({ ...params, style: DEFAULT_EDGE_STYLE }, eds)
            );
        },
        [setEdges]
    );

    return (
        <div className="relative h-[calc(100vh)] w-full">
            <ReactFlow
                nodeTypes={nodeTypesMemo as any}
                nodes={nodes as any}
                edges={edges as any}
                onNodesChange={handleNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onConnectStart={onConnectStart}
                onConnectEnd={onConnectEnd}
                onDragOver={(e: React.DragEvent) => {
                    // Always prevent default so drop fires reliably
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                }}
                onDrop={(e: React.DragEvent) => {
                    e.preventDefault();
                    const raw = e.dataTransfer.getData("application/reactflow");
                    if (!raw) return;
                    try {
                        const payload = JSON.parse(raw) as {
                            title: string;
                            kind: NodeKind;
                            laneKey?: "client" | "server" | "external";
                            bgColor: string;
                            textColor: string;
                            iconKey?: string;
                        };
                        const pos = rf.screenToFlowPosition({
                            x: e.clientX,
                            y: e.clientY,
                        });
                        const id = `n${newIds.current.node++}`;
                        if (payload.kind === "lane") {
                            setNodes((nds) => [
                                ...nds,
                                {
                                    id,
                                    type: "lane",
                                    data: {
                                        title: payload.title,
                                        laneKey: payload.laneKey,
                                    },
                                    position: { x: pos.x - 450, y: pos.y - 60 },
                                    style: { width: 900, height: 120 },
                                    draggable: true,
                                    selectable: true,
                                } as unknown as Node,
                            ]);
                            return;
                        }
                        if (payload.kind === "if-else") {
                            setNodes((nds) => [
                                ...nds,
                                {
                                    id,
                                    type: "ifelse",
                                    data: {
                                        title: payload.title || "If / Else",
                                        branches: [0],
                                        branchTitles: {},
                                    },
                                    position: { x: pos.x - 110, y: pos.y - 60 },
                                    style: { width: 220, height: 140 },
                                } as unknown as Node,
                            ]);
                            return;
                        }
                        setNodes((nds) => [
                            ...nds,
                            {
                                id,
                                type: "card",
                                data: {
                                    title: payload.title,
                                    kind: payload.kind,
                                    bgColor: payload.bgColor,
                                    textColor: payload.textColor,
                                    icon: iconFromKey(payload.iconKey),
                                },
                                position: pos,
                                width: 180,
                                height: 90,
                            } as unknown as Node,
                        ]);
                    } catch {}
                }}
                nodesDraggable={tool === "grab"}
                panOnDrag={tool === "grab"}
                elementsSelectable={true}
                onNodeClick={(_, n) => setSelectedNodeId(n.id)}
                onEdgeClick={(_, e) => {
                    setSelectedEdgeId(e.id);
                    setSelectedNodeId(null);
                }}
                onPaneClick={() => {
                    setSelectedNodeId(null);
                    setSelectedEdgeId(null);
                }}
                fitView
            >
                <Background gap={12} />
            </ReactFlow>

            {/* Right-side sliding inspector */}
            <div
                className="absolute top-1/2 bg-card -translate-y-1/2 right-4 max-h-[80vh] min-w-[200px] min-h-[50vh] border border-foreground/25 rounded-xl bg-background/95 backdrop-blur transition-transform duration-300 z-50"
                style={{
                    transform:
                        selectedNodeId || selectedEdgeId
                            ? "translateX(0)"
                            : "translateX(150%)",
                    pointerEvents:
                        selectedNodeId || selectedEdgeId ? "auto" : "none",
                }}
            >
                {(selectedNodeId || selectedEdgeId) && (
                    <div className="h-full overflow-y-auto">
                        <div className="flex items-center justify-between p-4 border-b border-foreground/20">
                            <div className="text-sm font-semibold">
                                {selectedNodeId ? "Node" : "Connection"}
                            </div>
                            <button
                                className="text-xs px-2 py-1 rounded-md border border-foreground/30 hover:bg-foreground/5"
                                onClick={() => {
                                    setSelectedNodeId(null);
                                    setSelectedEdgeId(null);
                                }}
                            >
                                Close
                            </button>
                        </div>
                        <div className="p-4 text-sm">
                            {selectedNodeId &&
                                (() => {
                                    const n = nodes.find(
                                        (x) => x.id === selectedNodeId
                                    ) as any;
                                    if (!n) return null;
                                    return (
                                        <div className="space-y-3">
                                            <div className="text-xs uppercase text-foreground/60">
                                                Details
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="text-foreground/60">
                                                    Id
                                                </div>
                                                <div>{n.id}</div>
                                                {n.type === "lane" ? (
                                                    <>
                                                        <div className="text-foreground/60">
                                                            Type
                                                        </div>
                                                        <div>
                                                            Lane (
                                                            {n.data?.laneKey})
                                                        </div>
                                                        <div className="text-foreground/60">
                                                            Title
                                                        </div>
                                                        <div>
                                                            {n.data?.title}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <div className="text-foreground/60">
                                                            Kind
                                                        </div>
                                                        <div>
                                                            {n.data?.kind}
                                                        </div>
                                                        <div className="text-foreground/60">
                                                            Title
                                                        </div>
                                                        <div>
                                                            {n.data?.title}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })()}
                            {selectedEdgeId &&
                                (() => {
                                    const e = edges.find(
                                        (x) => x.id === selectedEdgeId
                                    ) as any;
                                    if (!e) return null;
                                    return (
                                        <div className="space-y-3">
                                            <div className="text-xs uppercase text-foreground/60">
                                                Connection
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="text-foreground/60">
                                                    Id
                                                </div>
                                                <div>{e.id}</div>
                                                <div className="text-foreground/60">
                                                    From
                                                </div>
                                                <div>{e.source}</div>
                                                <div className="text-foreground/60">
                                                    To
                                                </div>
                                                <div>{e.target}</div>
                                                <div className="text-foreground/60">
                                                    Type
                                                </div>
                                                <div>{e.type}</div>
                                            </div>
                                        </div>
                                    );
                                })()}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FlowCanvas;
