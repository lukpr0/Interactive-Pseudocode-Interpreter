<div id="options" class="area border border-radius">
    <div class="flex-item">
        <Option name="interpreter-active" bind:checked={shared.autorun}>Run on code change</Option>
        <div>
            <label for="in-steptime">Time per step</label>
            <input id="in-steptime" type="number" bind:value={shared.stepDuration} step="100" min="0">
        </div>
        <div>
            <input type="button" value="run" onclick={ runInterpreter } disabled={shared.interpreterState == InterpreterState.RUNNING}>
            <input type="button" value="step" onclick={ stepInterpreter } disabled={shared.interpreterState != InterpreterState.READY}>
            <input type="button" value="reset" onclick={ resetInterpreter }>
        </div>
        <div class="flex">
            <input type="button" value="share" onclick={share}>
            <input type="text" bind:value={shared.shareLink}>
        </div>
    </div>
    <div class="flex-item">
        <Option name="vim-mode" bind:checked={shared.vimMode}>Enable vim mode</Option>
        <Option name="dark-mode" bind:checked={shared.darkMode}>Dark mode</Option>
        <Option name="reset-graph" bind:checked={shared.resetGraph}>Reset graph on new run</Option>
        <div>
            <label for="theme-pichker">Colortheme</label>
            <select bind:value={shared.colors} id="theme-picker">
                <option value="none">none</option>
                <option value="code">code</option>
                <option value="monokai">monokai</option>
                <option value="eclipse">eclipse</option>
            </select>
        </div>
        <span><a href="https://github.com/lukpr0/Interactive-Pseudocode-Interpreter">report bugs</a></span>
        {#if shared.debug}
        <span>Versions: Frontend: {__FRONTEND_VERSION__} Interpreter: {__INTERPRETER_VERSION__} Parser: {__PARSER_VERSION__}</span>
        {/if}
    </div>
</div>

<script lang="ts">
    import { page } from "$app/state";
    import { InterpreterState } from "$lib/shared/interpreterState";
    import Option from "$lib/shared/Option.svelte";
    import { shared } from "$lib/shared/state.svelte";
    import { Codeli } from "./codeli";

    let {
        runInterpreter = undefined,
        stepInterpreter = undefined,
        resetInterpreter = undefined
    }: {
        runInterpreter?: ((e: Event) => void),
        stepInterpreter?: ((e: Event) => void),
        resetInterpreter?: ((e: Event) => void)
     } = $props();

    function share(_: Event) {
        const url = new URL(page.url.href.replace(page.url.search, ''))

        const [compressed, size] = Codeli.compress(shared.code)
        const encoded = Codeli.numsToStr(compressed, size)

        url.searchParams.append('code', encoded)
        url.searchParams.append('size', size.toString())
        shared.shareLink = url.toString()
    }

</script>

<style>
    #options {
        grid-column: span 5;
        grid-row: span 2;
        display: flex;
    }

    .flex-item * {
        margin-bottom: 5px;
    }

    span a {
        color: var(--secondary);
        text-decoration: none;
        &:visited {
            color: var(--primary);
        }
    }

</style>