import { SquareArrowOutUpRight } from "lucide-react"
import {
    useCallback,
    useDeferredValue,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react"
import { fieldClass } from "@/components/Tools/fields"
import type {
    ExperimentInfo,
    ExperimentScope,
} from "../libsadancore/libsadancore.js"
import { monaco, setupMonaco } from "../monaco"
import { useExplorerStore } from "../store"
import { iconButtonClass } from "./Explorer"
import { errorMessage, useAsync } from "./useAsync"
import VirtualList from "./VirtualList"

type ExperimentType = ExperimentInfo["type"]

const TYPES: { value: ExperimentType; label: string }[] = [
    { value: "apex", label: "Apex" },
    { value: "normal", label: "Normal" },
]

const SCOPES: { value: ExperimentScope; label: string }[] = [
    { value: "user", label: "User" },
    { value: "guild", label: "Guild" },
    { value: "installation", label: "Installation" },
]

const DATE_REGEX = /^(\d{4})-(\d{2})(?:-(\d{2}))?(?=[-_])/

const badgeClass =
    "rounded-md bg-zinc-200 px-1.5 py-0.5 text-[0.65rem] font-semibold text-neutral-600 uppercase dark:bg-zinc-800 dark:text-neutral-400"

const mutedClass =
    "flex size-full items-center justify-center text-lg font-medium text-neutral-500"

function toggled<T>(set: ReadonlySet<T>, value: T) {
    const next = new Set(set)
    if (!next.delete(value)) next.add(value)
    return next
}

function FilterPills<T extends string>({
    options,
    counts,
    enabled,
    onToggle,
}: {
    options: { value: T; label: string }[]
    counts: Record<string, number>
    enabled: ReadonlySet<T>
    onToggle: (value: T) => void
}) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {options.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    aria-pressed={enabled.has(value)}
                    onClick={() => onToggle(value)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                        enabled.has(value)
                            ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                            : "border-zinc-300 text-neutral-500 hover:text-neutral-800 dark:border-zinc-700 dark:hover:text-neutral-200"
                    }`}
                >
                    {label} {counts[value] ?? 0}
                </button>
            ))}
        </div>
    )
}

export default function Experiments() {
    const bundleApi = useExplorerStore((s) => s.bundleApi)
    const loadExperiments = useCallback(
        () => bundleApi!.getExperiments(),
        [bundleApi],
    )
    const experiments = useAsync(bundleApi ? loadExperiments : null)
    const [input, setInput] = useState("")
    const query = useDeferredValue(input.trim().toLowerCase())
    const [types, setTypes] = useState<ReadonlySet<ExperimentType>>(
        () => new Set(TYPES.map(({ value }) => value)),
    )
    const [scopes, setScopes] = useState<ReadonlySet<ExperimentScope>>(
        () => new Set(SCOPES.map(({ value }) => value)),
    )
    const [selected, setSelected] = useState<ExperimentInfo | null>(null)

    const sorted = useMemo(
        () =>
            (experiments.data ?? [])
                .map((experiment) => {
                    const match = DATE_REGEX.exec(experiment.name)
                    const date = match
                        ? (+match[1] * 100 + +match[2]) * 100 + +(match[3] ?? 0)
                        : -1
                    return [date, experiment] as const
                })
                .toSorted(([a], [b]) => b - a)
                .map(([, experiment]) => experiment),
        [experiments],
    )

    const counts = useMemo(() => {
        const totals: Record<string, number> = {}
        for (const { type, scope } of sorted) {
            totals[type] = (totals[type] ?? 0) + 1
            totals[scope] = (totals[scope] ?? 0) + 1
        }
        return totals
    }, [sorted])

    const visible = useMemo(
        () =>
            sorted.filter(
                ({ type, scope, name, label }) =>
                    types.has(type) &&
                    scopes.has(scope) &&
                    (!query ||
                        name.toLowerCase().includes(query) ||
                        label?.toLowerCase().includes(query)),
            ),
        [sorted, types, scopes, query],
    )

    if (experiments.status === "error") {
        return (
            <p className={mutedClass}>
                Failed to load experiments: {errorMessage(experiments.error)}
            </p>
        )
    }

    if (experiments.status !== "success") {
        return <p className={mutedClass}>Loading experiments…</p>
    }

    if (!sorted.length) {
        return <p className={mutedClass}>No experiments in this build</p>
    }

    return (
        <div className="flex size-full flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b border-zinc-300 p-2 dark:border-zinc-800">
                <input
                    type="search"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Filter by name or label"
                    aria-label="Filter experiments"
                    className={`${fieldClass} max-w-80`}
                />
                <FilterPills
                    options={TYPES}
                    counts={counts}
                    enabled={types}
                    onToggle={(type) => setTypes((prev) => toggled(prev, type))}
                />
                <FilterPills
                    options={SCOPES}
                    counts={counts}
                    enabled={scopes}
                    onToggle={(scope) =>
                        setScopes((prev) => toggled(prev, scope))
                    }
                />
                <span className="text-sm text-neutral-500 tabular-nums">
                    {visible.length} / {sorted.length}
                </span>
            </div>
            <div className="flex min-h-0 grow max-md:flex-col">
                <VirtualList
                    key={visible.length}
                    className="w-96 shrink-0 border-r border-zinc-300 max-md:h-1/2 max-md:w-full max-md:border-r-0 max-md:border-b dark:border-zinc-800"
                    count={visible.length}
                    rowHeight={52}
                    renderRow={(index) => {
                        const experiment = visible[index]

                        return (
                            <button
                                type="button"
                                onClick={() => setSelected(experiment)}
                                aria-current={
                                    experiment === selected ? "true" : undefined
                                }
                                className={`flex h-full w-full cursor-pointer flex-col justify-center gap-0.5 border-b border-zinc-300 px-3 text-left hover:bg-zinc-200 dark:border-zinc-800 dark:hover:bg-zinc-800 ${
                                    experiment === selected
                                        ? "bg-zinc-200 dark:bg-zinc-800"
                                        : ""
                                }`}
                            >
                                <span className="flex items-center gap-1.5">
                                    <span className="truncate font-mono text-xs font-semibold text-rose-600 dark:text-rose-400">
                                        {experiment.name}
                                    </span>
                                    <span className={badgeClass}>
                                        {experiment.type}
                                    </span>
                                    <span className={badgeClass}>
                                        {experiment.scope}
                                    </span>
                                </span>
                                {experiment.label != null &&
                                    experiment.label !== experiment.name && (
                                        <span className="truncate text-xs text-neutral-600 dark:text-neutral-400">
                                            {experiment.label}
                                        </span>
                                    )}
                            </button>
                        )
                    }}
                />
                <ExperimentConfig experiment={selected} />
            </div>
        </div>
    )
}

function ExperimentConfig({
    experiment,
}: {
    experiment: ExperimentInfo | null
}) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [model, setModel] = useState<monaco.editor.ITextModel | null>(null)

    useEffect(() => {
        let editor: monaco.editor.IStandaloneCodeEditor | undefined
        let created: monaco.editor.ITextModel | undefined
        let cancelled = false

        void setupMonaco("json").then(() => {
            if (cancelled) return
            created = monaco.editor.createModel("", "json")
            editor = monaco.editor.create(containerRef.current!, {
                model: created,
                readOnly: true,
                automaticLayout: true,
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
            })
            setModel(created)
        })

        return () => {
            cancelled = true
            editor?.dispose()
            created?.dispose()
        }
    }, [])

    useEffect(() => {
        model?.setValue(
            experiment
                ? JSON.stringify(
                      {
                          defaultConfig: experiment.defaultConfig,
                          variants: Object.fromEntries(
                              experiment.variants.map(
                                  ({ key, label, config }) => [
                                      label != null ? `${key}: ${label}` : key,
                                      config,
                                  ],
                              ),
                          ),
                      },
                      null,
                      4,
                  )
                : "",
        )
    }, [model, experiment])

    async function openExperiment() {
        const { bundleApi, navigate } = useExplorerStore.getState()
        if (!experiment || !bundleApi) return

        const location = await bundleApi.getSearchLocation(
            experiment.moduleId,
            experiment.rawIndex,
        )
        useExplorerStore.setState({ panel: "code" })
        navigate(experiment.moduleId, {
            sl: location.lineNumber,
            sc: location.column,
        })
    }

    return (
        <div className="flex min-h-0 min-w-0 grow flex-col">
            {experiment && (
                <div className="flex items-center gap-2 border-b border-zinc-300 px-3 py-2 dark:border-zinc-800">
                    <div className="flex min-w-0 grow flex-col leading-tight">
                        <span className="truncate font-mono text-sm font-semibold">
                            {experiment.name}
                        </span>
                        {experiment.label != null && (
                            <span className="truncate text-xs text-neutral-500">
                                {experiment.label}
                            </span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={openExperiment}
                        aria-label={`Go to ${experiment.moduleId}.js`}
                        title={`Go to ${experiment.moduleId}.js`}
                        className={iconButtonClass}
                    >
                        <SquareArrowOutUpRight size={16} />
                    </button>
                </div>
            )}
            <div
                ref={containerRef}
                className={`min-h-0 grow ${experiment ? "" : "hidden"}`}
            />
            {!experiment && <p className={mutedClass}>Select an experiment</p>}
        </div>
    )
}
