import * as css from "css-tree"
import { useCallback, useEffect, useRef } from "react"
import { monaco, setupMonaco } from "../monaco"
import { getModuleModel, useExplorerStore } from "../store"
import { errorMessage, useAsync } from "./useAsync"

const PROVIDER_KEY = "discord-css-class-editor"
const MARKER_NS = "discord-css-class-editor-markers"

// The var() completion is lifted from tailwindcss-intellisense
const VAR_REGEX = /[\s:;/*(){}](?<helper>var)\(\s*['"]?(?<path>[^)'"]*)$/

export default function CssEditor() {
    const bundleApi = useExplorerStore((s) => s.bundleApi)
    const containerRef = useRef<HTMLDivElement>(null)
    const loadCss = useCallback(async () => {
        const [modules, vars] = await Promise.all([
            bundleApi!.getCssModules(),
            bundleApi!.getCssVars(),
            setupMonaco("css"),
        ])
        return { modules, vars }
    }, [bundleApi])
    const data = useAsync(bundleApi ? loadCss : null)

    useEffect(() => {
        if (data.status !== "success") return
        const { modules, vars } = data.data

        const names = new Map(
            modules.flatMap(({ class_names }) =>
                class_names.map(
                    (className) =>
                        [className.value.split(" ")[0], className] as const,
                ),
            ),
        )

        const options = monaco.css.cssDefaults.options
        monaco.css.cssDefaults.setOptions({
            ...options,
            data: {
                ...options.data,
                dataProviders: {
                    ...options.data?.dataProviders,
                    [PROVIDER_KEY]: {
                        version: 1.1,
                        pseudoElements: [...names].map(([name, value]) => ({
                            name: `.${name}`,
                            description: `defined in ${value.module}, exported as ${value.exported_as}`,
                        })),
                    },
                },
            },
        })

        const uri = monaco.Uri.parse(`file:///${PROVIDER_KEY}.css`)
        const model =
            monaco.editor.getModel(uri) ??
            monaco.editor.createModel("", "css", uri)
        const editor = monaco.editor.create(containerRef.current!, {
            model,
            automaticLayout: true,
            fontSize: 13,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
        })

        let timeout: ReturnType<typeof setTimeout> | undefined
        const listener = model.onDidChangeContent(() => {
            clearTimeout(timeout)
            timeout = setTimeout(() => {
                const markers: monaco.editor.IMarkerData[] = []

                try {
                    css.walk(css.parse(model.getValue(), { positions: true }), {
                        visit: "ClassSelector",
                        enter(node) {
                            if (names.has(node.name) || !node.loc) return
                            markers.push({
                                startLineNumber: node.loc.start.line,
                                startColumn: node.loc.start.column,
                                endLineNumber: node.loc.end.line,
                                endColumn: node.loc.end.column,
                                severity: monaco.MarkerSeverity.Warning,
                                message: `class \`.${node.name}\` is not used by discord at all`,
                            })
                        },
                    })
                } catch {
                    markers.length = 0
                }

                monaco.editor.setModelMarkers(model, MARKER_NS, markers)
            }, 1000)
        })

        const definitions = monaco.languages.registerDefinitionProvider("css", {
            async provideDefinition(target, position) {
                if (target !== model) return

                const ast = css.parse(model.getValue(), { positions: true })
                const offset = model.getOffsetAt(position)
                let node = ast
                css.walk(ast, (child) => {
                    if (
                        child.loc &&
                        child.loc.start.offset <= offset &&
                        offset < child.loc.end.offset
                    ) {
                        node = child
                    }
                })
                if (node.type !== "ClassSelector") return

                const className = names.get(node.name)
                if (!className) return

                const source = await getModuleModel(className.module)
                const start = source.getPositionAt(className.span.start)
                const end = source.getPositionAt(className.span.end)

                return {
                    uri: source.uri,
                    range: {
                        startLineNumber: start.lineNumber,
                        startColumn: start.column,
                        endLineNumber: end.lineNumber,
                        endColumn: end.column,
                    },
                }
            },
        })

        const completions = monaco.languages.registerCompletionItemProvider(
            "css",
            {
                triggerCharacters: ["(", "-"],
                provideCompletionItems(target, position) {
                    const match = ` ${target.getValueInRange({
                        startLineNumber: position.lineNumber,
                        startColumn: 1,
                        endLineNumber: position.lineNumber,
                        endColumn: position.column,
                    })}`.match(VAR_REGEX)
                    if (!match?.groups) return { suggestions: [] }

                    const range = new monaco.Range(
                        position.lineNumber,
                        position.column - match.groups.path.length,
                        position.lineNumber,
                        position.column,
                    )
                    const pad = String(vars.length).length

                    return {
                        suggestions: vars.map((name, i) => ({
                            label: name,
                            kind: monaco.languages.CompletionItemKind.Variable,
                            insertText: name,
                            range,
                            sortText: `_a_${String(i).padStart(pad, "0")}`,
                        })),
                    }
                },
            },
        )

        return () => {
            clearTimeout(timeout)
            listener.dispose()
            definitions.dispose()
            completions.dispose()
            monaco.editor.setModelMarkers(model, MARKER_NS, [])
            editor.dispose()

            const current = monaco.css.cssDefaults.options
            const dataProviders = { ...current.data?.dataProviders }
            delete dataProviders[PROVIDER_KEY]
            monaco.css.cssDefaults.setOptions({
                ...current,
                data: { ...current.data, dataProviders },
            })
        }
    }, [data])

    if (data.status === "error") {
        return (
            <p className="flex size-full items-center justify-center text-lg font-medium text-neutral-500">
                Failed to load CSS: {errorMessage(data.error)}
            </p>
        )
    }

    return (
        <>
            {data.status !== "success" && (
                <p className="flex size-full items-center justify-center text-lg font-medium text-neutral-500">
                    Loading CSS classes…
                </p>
            )}
            <div
                ref={containerRef}
                className={`size-full ${data.status === "success" ? "" : "hidden"}`}
            />
        </>
    )
}
