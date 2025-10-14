import clsx from "clsx";
import {
    ActivityIcon,
    BracesIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ClockIcon,
    CodeIcon,
    CombineIcon,
    ExternalLinkIcon,
    LaptopMinimalIcon,
    MailIcon,
    MergeIcon,
    RepeatIcon,
    SparklesIcon,
    SquareIcon,
    StickyNoteIcon,
    UserIcon,
} from "lucide-react";
import React from "react";
import { useState } from "react";

type SidebarSection = {
    title: string;
    items: {
        kind: string;
        label: string;
        displayTitle?: string;
        icon?: React.ReactNode;
        bgColor?: string;
        textColor?: string;
    }[];
};

const iconStyle = "w-3 h-3";

const sections: SidebarSection[] = [
    {
        title: "Add",
        items: [
            {
                kind: "agent",
                label: "Agent",
                displayTitle: "Add agent node",
                icon: (
                    <span className="bg-emerald-400 p-2 rounded-lg">
                        <SparklesIcon
                            className={clsx(iconStyle, "text-emerald-950")}
                        />
                    </span>
                ),
                bgColor: "bg-emerald-400",
                textColor: "text-emerald-950",
            },
            // {
            //     label: "LLM",
            //     displayTitle: "Add LLM node",
            //     icon: (
            //         <span className="bg-blue-400 p-2 rounded-lg">
            //             <SparklesIcon
            //                 className={clsx(iconStyle, "text-blue-950")}
            //             />
            //         </span>
            //     ),
            //     bgColor: "bg-blue-400",
            //     textColor: "text-blue-950",
            // },
            // {
            //     label: "Enrichment",
            //     displayTitle: "Add enrichment node",
            //     icon: (
            //         <span className="bg-red-400 p-2 rounded-lg">
            //             <SparklesIcon
            //                 className={clsx(iconStyle, "text-red-950")}
            //             />
            //         </span>
            //     ),
            //     bgColor: "bg-red-400",
            //     textColor: "text-red-950",
            // },
            {
                kind: "note",
                label: "Note",
                displayTitle: "Add note node",
                icon: (
                    <span className="bg-gray-400 p-2 rounded-lg">
                        <StickyNoteIcon
                            className={clsx(iconStyle, "text-gray-950")}
                        />
                    </span>
                ),
                bgColor: "bg-gray-400",
                textColor: "text-gray-950",
            },
            {
                kind: "end",
                label: "End",
                displayTitle: "Add end node",
                icon: (
                    <span className="bg-red-400 p-2 rounded-lg">
                        <SquareIcon
                            className={clsx(iconStyle, "text-red-950")}
                        />
                    </span>
                ),
                bgColor: "bg-red-400",
                textColor: "text-red-950",
            },

            // {
            //     label: "Lane",
            //     displayTitle: "Add lane node",
            //     icon: (
            //         <span className="bg-blue-400 p-2 rounded-lg">
            //             <LaptopMinimalIcon
            //                 className={clsx(iconStyle, "text-blue-950")}
            //             />
            //         </span>
            //     ),
            //     bgColor: "bg-blue-400",
            //     textColor: "text-blue-950",
            // },
        ],
    },

    {
        title: "Tools",
        items: [
            {
                kind: "browser",
                label: "Browser",
                displayTitle: "Add browser tool",
                icon: (
                    <span className="bg-yellow-400 p-2 rounded-lg">
                        <LaptopMinimalIcon
                            className={clsx(iconStyle, "text-yellow-950")}
                        />
                    </span>
                ),
                bgColor: "bg-yellow-400",
                textColor: "text-yellow-950",
            },
            {
                kind: "code runner",
                label: "Code Runner",
                displayTitle: "Add code runner tool",
                icon: (
                    <span className="bg-yellow-400 p-2 rounded-lg">
                        <CodeIcon
                            className={clsx(iconStyle, "text-yellow-950")}
                        />
                    </span>
                ),
                bgColor: "bg-yellow-400",
                textColor: "text-yellow-950",
            },
            {
                kind: "email",
                label: "Email",
                displayTitle: "Add email tool",
                icon: (
                    <span className="bg-yellow-400 p-2 rounded-lg">
                        <MailIcon
                            className={clsx(iconStyle, "text-yellow-950")}
                        />
                    </span>
                ),
                bgColor: "bg-yellow-400",
                textColor: "text-yellow-950",
            },
        ],
    },
    {
        title: "Logic",
        items: [
            {
                kind: "if-else",
                label: "If / else",
                displayTitle: "Add if / else node",
                icon: (
                    <span className="bg-orange-400 p-2 rounded-lg">
                        <BracesIcon
                            className={clsx(iconStyle, "text-orange-950")}
                        />
                    </span>
                ),
                bgColor: "bg-orange-500",
                textColor: "text-orange-950",
            },
            {
                kind: "loop",
                label: "Loop",
                displayTitle: "Add loop node",
                icon: (
                    <span className="bg-orange-400 p-2 rounded-lg">
                        <RepeatIcon
                            className={clsx(iconStyle, "text-orange-950")}
                        />
                    </span>
                ),
                bgColor: "bg-orange-500",
                textColor: "text-orange-950",
            },
            {
                kind: "wait",
                label: "Wait",
                displayTitle: "Add wait node",
                icon: (
                    <span className="bg-orange-400 p-2 rounded-lg">
                        <ClockIcon
                            className={clsx(iconStyle, "text-orange-950")}
                        />
                    </span>
                ),
                bgColor: "bg-orange-400",
                textColor: "text-orange-950",
            },
        ],
    },
    {
        title: "Data",
        items: [
            {
                kind: "transform",
                label: "Transform",
                displayTitle: "Add filter, merge, duplicate, etc. node",
                icon: (
                    <span className="bg-indigo-400 p-2 rounded-lg">
                        <MergeIcon
                            className={clsx(iconStyle, "text-indigo-950")}
                        />
                    </span>
                ),
                bgColor: "bg-indigo-400",
                textColor: "text-indigo-950",
            },

            {
                kind: "state",
                label: "State",
                displayTitle: "Apply state node",
                icon: (
                    <span className="bg-indigo-400 p-2 rounded-lg">
                        <ActivityIcon
                            className={clsx(iconStyle, "text-indigo-950")}
                        />
                    </span>
                ),
                bgColor: "bg-indigo-400",
                textColor: "text-indigo-950",
            },
            {
                kind: "context",
                label: "Context",
                displayTitle: "Add context node",
                icon: (
                    <span className="bg-indigo-400 p-2 rounded-lg">
                        <CombineIcon
                            className={clsx(iconStyle, "text-indigo-950")}
                        />
                    </span>
                ),
                bgColor: "bg-indigo-400",
                textColor: "text-indigo-950",
            },
        ],
    },
];

export function Sidebar() {
    const [open, setOpen] = useState(false);

    const toggleSidebar = () => {
        setOpen(!open);
    };

    return (
        <>
            {open ? (
                <button
                    className="absolute rounded-r-lg bg-primary text-primary-foreground h-[80px] w-[14px] left-0 z-100 bottom-1/2 translate-y-1/2"
                    onClick={toggleSidebar}
                    title="Open sidebar"
                    aria-label="Open sidebar"
                >
                    <ChevronRightIcon className="w-4 h-4" />
                </button>
            ) : (
                <aside
                    className={clsx(
                        "absolute w-[200px] overflow-y-auto z-100 left-4 translate-y-1/2 bottom-1/2 h-auto max-h-[75vh] border rounded-lg bg-card border-foreground/25 border-r"
                    )}
                >
                    <div className="h-full relative">
                        <button
                            className="absolute top-2 right-2 text-foreground"
                            onClick={toggleSidebar}
                            title="Close sidebar"
                            aria-label="Close sidebar"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                        </button>
                        <div className="p-2 space-y-4">
                            {/* Sections */}
                            <div className="space-y-6">
                                {sections.map((section) => (
                                    <div key={section.title}>
                                        <div className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-foreground">
                                            {section.title}
                                        </div>

                                        <div
                                            className={clsx(
                                                "flex flex-col gap-1 items-center w-full"
                                            )}
                                        >
                                            {section.items.map((item) => (
                                                <button
                                                    key={item.label}
                                                    title={item.displayTitle}
                                                    className={clsx(
                                                        "h-9 px-1 w-full rounded-md cursor-pointer hover:bg-foreground/5 text-left"
                                                    )}
                                                    draggable
                                                    onDragStart={(e) => {
                                                        const lower =
                                                            item.label.toLowerCase();
                                                        const isLane =
                                                            lower.startsWith(
                                                                "lane:"
                                                            );
                                                        const payload = {
                                                            title: item.label
                                                                .replace(
                                                                    /^lane:\s*/i,
                                                                    ""
                                                                )
                                                                .trim(),
                                                            kind: item.kind,
                                                            laneKey: isLane
                                                                ? lower.includes(
                                                                      "client"
                                                                  )
                                                                    ? "client"
                                                                    : lower.includes(
                                                                            "server"
                                                                        )
                                                                      ? "server"
                                                                      : "external"
                                                                : undefined,
                                                            bgColor:
                                                                item.bgColor,
                                                            textColor:
                                                                item.textColor,
                                                            iconKey: isLane
                                                                ? undefined
                                                                : lower,
                                                        } as const;
                                                        e.dataTransfer.setData(
                                                            "application/reactflow",
                                                            JSON.stringify(
                                                                payload
                                                            )
                                                        );
                                                        e.dataTransfer.effectAllowed =
                                                            "move";
                                                    }}
                                                >
                                                    <div className="text-foreground flex items-center gap-2">
                                                        {item.icon}
                                                        {item.label}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            )}
        </>
    );
}

export default Sidebar;
