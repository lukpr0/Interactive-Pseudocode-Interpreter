import type { Graph } from "@interactive-pseudo/graph";
import type ErrorInformation from "./errorLocation";
import { InterpreterState } from "./interpreterState";

type Markup = { code: string, headers: string }

export const shared: {
    code: string,
    vimMode: boolean,
    autorun: boolean,
    interpreterState: InterpreterState,
    debug: boolean,
    shareLink: string,
    displayedError: string,
    errorLocations: ErrorInformation[],
    variables: string[][][],
    headers: boolean,
    markup: {typst: Markup, latex: Markup, ast: string},
    logs: string[],
    darkMode: boolean,
    stepDuration: number,
    graph: Graph | undefined,
    updateGraph: (hasUpdates: boolean) => void,
    resetGraph: boolean,
    colors: string
} = $state({
    code: "",
    vimMode: false,
    autorun: true,
    interpreterState: InterpreterState.READY,
    debug: false,
    shareLink: "",
    displayedError: "",
    errorLocations: [],
    variables: [],
    headers: true,
    markup: {typst: { code: "", headers: ""}, latex: { code: "", headers: ""}, ast: ""},
    logs: [],
    darkMode: false,
    stepDuration: 0,
    graph: undefined,
    updateGraph: (_) => {},
    resetGraph: false,
    colors: "none"
})