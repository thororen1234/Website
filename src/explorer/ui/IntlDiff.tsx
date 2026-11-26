import { useCallback, useDeferredValue, useMemo, useState } from "react"
import { fieldClass } from "@/components/Tools/fields"
import { getBuilds } from "../api"
import { SERVER_BASE_URL } from "../config"
import { loadIntlKeys } from "../lsp"
import { useExplorerStore } from "../store"
import type { Build, IntlDiff as IntlDiffData } from "../types"
import { errorMessage, useAsync } from "./useAsync"
import VirtualList from "./VirtualList"

type List = "found" | "missing" | "stale" | "added" | "removed"

const LISTS: { value: List; label: string }[] = [
    { value: "found", label: "Found" },
    { value: "missing", label: "Missing" },
    { value: "stale", label: "Stale" },
    { value: "added", label: "Added" },
    { value: "removed", label: "Removed" },
]

const mutedClass =
    "flex size-full items-center justify-center text-lg font-medium text-neutral-500"

export default function IntlDiff() {
    const buildHash = useExplorerStore((s) => s.buildHash)!
    const [compare, setCompare] = useState(false)
    const [list, setList] = useState<List>("found")
    const [input, setInput] = useState("")
    const query = useDeferredValue(input.trim().toLowerCase())

    const loadDiff = useCallback(async () => {
        let previous: Build | undefined
        if (compare) {
            let current = false
            let before: number | undefined
            do {
                const page = await getBuilds(before)
                for (const build of page.builds) {
                    if (current) {
                        previous = build
                        break
                    }
                    current = build.hash === buildHash
                }
                before = page.nextCursor
            } while (!previous && before != null)
            if (!previous) throw new Error("No previous build")
        }

        const res = await fetch(
            `${SERVER_BASE_URL}/build/${encodeURIComponent(buildHash)}/intl/diff${
                previous ? `?against=${previous.hash}` : ""
            }`,
        )
        if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`)

        const [diff, keys] = await Promise.all([
            res.json() as Promise<IntlDiffData>,
            loadIntlKeys(),
        ])
        return { diff, keys, previous }
    }, [buildHash, compare])
    const data = useAsync(loadDiff)

    const counts = useMemo(
        () =>
            data.data && {
                ...data.data.diff.counts,
                added: Object.keys(data.data.diff.added ?? {}).length,
                removed: Object.keys(data.data.diff.removed ?? {}).length,
            },
        [data],
    )

    const rows = useMemo(() => {
        if (!data.data) return []
        const { diff, keys } = data.data
        const entries: [string, string | null][] =
            list === "found"
                ? Object.entries(diff.found)
                : list === "missing"
                  ? diff.missing.map((hash) => [hash, null])
                  : list === "stale"
                    ? diff.stale.map((hash) => [hash, keys[hash] ?? null])
                    : Object.entries(diff[list] ?? {})

        return query
            ? entries.filter(
                  ([hash, name]) =>
                      hash.toLowerCase().includes(query) ||
                      name?.toLowerCase().includes(query),
              )
            : entries
    }, [data, list, query])

    return (
        <div className="flex size-full flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b border-zinc-300 p-2 dark:border-zinc-800">
                <div
                    role="tablist"
                    className="inline-flex w-fit flex-wrap rounded-xl bg-zinc-200 p-1 dark:bg-zinc-800"
                >
                    {LISTS.filter(
                        ({ value }) =>
                            compare ||
                            (value !== "added" && value !== "removed"),
                    ).map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            role="tab"
                            aria-selected={list === value}
                            onClick={() => setList(value)}
                            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                list === value
                                    ? "bg-zinc-100 text-neutral-900 shadow-sm dark:bg-zinc-700 dark:text-neutral-100"
                                    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            }`}
                        >
                            {label}
                            {counts && (
                                <span className="text-xs text-neutral-500 tabular-nums">
                                    {counts[value].toLocaleString()}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
                <input
                    type="search"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Search keys"
                    aria-label="Search keys"
                    className={`${fieldClass} max-w-64`}
                />
                <label className="flex cursor-pointer items-center gap-2 px-1 text-sm text-neutral-700 dark:text-neutral-300">
                    <input
                        type="checkbox"
                        checked={compare}
                        onChange={(event) => {
                            setCompare(event.target.checked)
                            setList(event.target.checked ? "added" : "found")
                        }}
                        className="accent-rose-500"
                    />
                    Compare with previous build
                    {data.data?.previous && ` (${data.data.previous.number})`}
                </label>
            </div>

            {data.status === "error" ? (
                <p className={mutedClass}>{errorMessage(data.error)}</p>
            ) : data.status !== "success" ? (
                <p className={mutedClass}>Loading intl keys…</p>
            ) : (
                <VirtualList
                    key={`${list}:${query}:${compare}`}
                    className="grow"
                    count={rows.length}
                    rowHeight={28}
                    renderRow={(index) => {
                        const [hash, name] = rows[index]

                        return (
                            <div className="flex h-full items-center gap-3 px-3 font-mono text-sm">
                                <span className="w-16 shrink-0 text-neutral-500">
                                    {hash}
                                </span>
                                {list !== "missing" && (
                                    <span
                                        className={`truncate ${name ? "" : "text-neutral-500"}`}
                                    >
                                        {name ?? "Unknown"}
                                    </span>
                                )}
                            </div>
                        )
                    }}
                />
            )}
        </div>
    )
}
