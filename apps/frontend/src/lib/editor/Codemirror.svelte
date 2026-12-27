
<div id="codemirror-container" bind:this={container} class="flex-item">

</div>
<script lang="ts">
    import { highlightWhitespace, keymap } from "@codemirror/view";
    import { basicSetup, EditorView } from "codemirror";
    import { indentWithTab } from "@codemirror/commands";
    import { vim } from "@replit/codemirror-vim";
    import { Compartment, EditorState, type Extension } from "@codemirror/state";
    import { onMount } from "svelte";
    import { lintGutter, setDiagnostics } from "@codemirror/lint"
    import type ErrorInformation from "../shared/errorLocation";
    import { shared } from "#lib/shared/state.svelte.ts";
    import { parser } from "./pseudo";
    import { code_extensions, monokai_extensions, eclipse_extensions, pseudoHighlighting, none_extensions } from "./highlight";
    import { LanguageSupport, LRLanguage } from "@codemirror/language";

    let {
        onchange = () => {},
        value = $bindable(''),
        vimMode = $bindable(false),
        errors = [],
        colors = $bindable("none"),
    }: {
        onchange: () => void,
        value: string,
        vimMode: boolean,
        errors: ErrorInformation[],
        colors: string
    } = $props();

    let container: HTMLElement;
    const vimCompartment = new Compartment()
    const vimPlugin = vimCompartment.of([])
    

    const baseTheme = EditorView.theme({
        "&": {
            color: "var(--text)",
        },
        ".cm-content": {
            caretColor: "var(--text-mute)"
        },
        "&.cm-focused .cm-cursor": {
            borderLeftColor: "var(--text-mute)"
        },
        "&.cm-focused .cm-selectionBackground, ::selection": {
            backgroundColor: "var(--primary)"
        },
        ".cm-gutters": {
            backgroundColor: "var(--bg-light)",
            color: "var(--text-mute)",
            border: "none"
        },
        ".cm-highlightSpace": {
            backgroundImage: "radial-gradient(circle at 50% 55%, var(--highlight) 20%, transparent 5%)"
        }
    })

    const fontSizeTheme = EditorView.theme({
        "&": {
            fontSize: "11pt"
        }
    });

    const darkTheme = EditorView.theme({
    }, {dark: true})
    
    const lightTheme = EditorView.theme({
    }, {dark: false})

    let parserWithMetadata = parser.configure({
        props: [
            pseudoHighlighting,
        ]
    });

    const pseudoLanguage = LRLanguage.define({
        parser: parserWithMetadata,
        languageData: {
            commentTokens: {line: ";"}
        }
    })

    function pseudo() {
        return new LanguageSupport(pseudoLanguage, [])
    }
    
    const themeCompartment = new Compartment()
    const themePlugin = themeCompartment.of([])
    
    const colorCompartment = new Compartment()
    const colorPlugin = colorCompartment.of([])

    const editorState = EditorState.create({
        doc: value,
        extensions: [
            basicSetup,
            vimPlugin,
            baseTheme,
            fontSizeTheme,
            themePlugin,
            lintGutter(),
            highlightWhitespace(),
            pseudo(),
            colorPlugin,
            EditorView.updateListener.of(v => {
                if (v.docChanged) {
                    value = v.state.doc.toString()
                    onchange()
                }
            }),
            //add info how to exit editor component
            //https://codemirror.net/examples/tab/
            keymap.of([indentWithTab])
        ],
    });

    let view: EditorView | undefined = $state();
    onMount(() => {
        view = new EditorView({state: editorState, parent: container});
    })

    $effect(
        () => {

            if (!view) return;
            const old = view.state.doc.toString()
            if (old == value) return;

            view?.dispatch({changes: {from: 0, to: view.state.doc.length, insert: value}})
        }
    )

    $effect(
        () => view!.dispatch({
            effects: [vimCompartment.reconfigure(vimMode ? vim() : [])]
        })
    )

    $effect(
        () => view!.dispatch({
            effects: [themeCompartment.reconfigure(shared.darkMode ? darkTheme : lightTheme)]
        })
    )

    $effect(
        () =>  view!.dispatch({
            effects: [colorCompartment.reconfigure(selectColortheme(colors))]
        })
    )
    
    $effect(
        () => {
            let specs = [setDiagnostics(editorState, errors.map(error => { return {
                from: error.start,
                to: error.stop+1,
                severity: "error",
                message: error.text
            }}))]
            view!.dispatch(...specs)
        }
    )

    function selectColortheme(color: string): Extension[] {
        switch (color) {
            case "code":
                return [...code_extensions, EditorView.theme({"&": { backgroundColor: "#1E1E1E" }})];
            case "monokai":
                return [...monokai_extensions, EditorView.theme({"&": { backgroundColor: "#272822" }})];
            case "eclipse":
                return [...eclipse_extensions, EditorView.theme({"&": { backgroundColor: "#FFFFFF" }})];
            default:
                return [...none_extensions, EditorView.theme({"&": { backgroundColor: "var(--bg)" }})]; 
        }
    }


</script>

<style>
    :global {
        /*.cm-gutters, .cm-content {
            min-height: 300px !important;
        }*/
        .cm-editor.cm-focused {
            outline: none;
        }
        .cm-gutters {
            background-color: var(--bg-light);
        }

        .cm-focused .cm-selection-Background ::selection {
            background-color: rgb(255, 101, 217) !important;
        }
    }

</style>
