import React from "react";
import type { CanvasNode } from "./types";
import clsx from "clsx";

export function NodeCard({
    node,
    onPointerDown,
    isSelected = false,
}: {
    node: CanvasNode;
    onPointerDown: (e: React.PointerEvent) => void;
    isSelected?: boolean;
}) {
    return (
        <div
            data-node="true"
            className={clsx(
                "absolute z-100 rounded-xl border bg-card shadow-sm cursor-grab active:cursor-grabbing select-none",
                isSelected
                    ? "border-none shadow-xl ring-2 ring-offset-2 ring-primary"
                    : "border-foreground/25"
            )}
            style={{
                left: node.x,
                top: node.y,
                width: node.width,
                height: node.height,
            }}
            onPointerDown={onPointerDown}
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center gap-2 px-3 py-2 border-b border-foreground/50">
                    {node.displayData.icon ?? (
                        <div
                            className={clsx(
                                "h-2 w-2 rounded-full",
                                node.displayData.bgColor
                            )}
                        />
                    )}
                    <div className="text-xs font-semibold uppercase tracking-wide text-foreground">
                        {node.displayData.kind}
                    </div>
                </div>
                <div className="flex-1 p-3 text-sm text-foreground/75">
                    {node.displayData.title}
                </div>
            </div>
        </div>
    );
}

export default NodeCard;
