export type ReleaseChannel = "stable" | "ptb" | "canary"

export interface Build {
    hash: string
    number: number
    firstSeen: number
    channels: ReleaseChannel[]
}

export interface BuildsPage<T> {
    builds: T[]
    nextCursor?: number
}

export type AndroidChannel = "alpha" | "beta" | "stable"

export interface AndroidBuild {
    versionCode: number
    version: string
    firstSeen: number
    channels: AndroidChannel[]
    bundleSize: number
    hermesVersion: number | null
    modules?: number
    sources?: number
}

export interface ModuleDeps {
    syncUses: number[]
    lazyUses: number[]
}

export interface ModulePosition {
    lineNumber: number
    column: number
}

export interface ModuleRange {
    startLineNumber: number
    startColumn: number
    endLineNumber: number
    endColumn: number
}

export interface ModuleLocation {
    moduleId: number
    range: ModuleRange
}

export interface ModuleHover {
    content: string
    range: ModuleRange
    i18nKey?: string
}

export interface SearchResults {
    moduleIds: Uint32Array
    rawIndices: Uint32Array
}

export interface SearchResult {
    lineNumber: number
    column: number
    preview: string
}

export interface SearchLocation {
    lineNumber: number
    column: number
}

export interface ModuleGraph {
    nodes: {
        id: string
        position: { x: number; y: number }
        width: number
        height: number
    }[]
    edges: { id: string; source: string; target: string }[]
}

export interface CssClassName {
    module: number
    exported_as: string
    span: { start: number; end: number }
    value: string
}

export interface CssModule {
    class_names: CssClassName[]
}

export interface IntlDiff {
    found: Record<string, string>
    missing: string[]
    stale: string[]
    counts: { found: number; missing: number; stale: number }
    added?: Record<string, string | null>
    removed?: Record<string, string | null>
}

export interface SourceMatch {
    file: number
    range: ModuleRange
    preview: string
}

export interface SourceSearchResults {
    matches: SourceMatch[]
    capped: boolean
}
