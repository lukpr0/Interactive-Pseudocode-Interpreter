
<div class="editor-wrapper area border border-radius flex flex-column">
    <TabGroup {items} />
</div>

{#snippet editor()}
    <div>
        <select onchange={e => { shared.code = e.target!.value; changeCode()}}>
            {#each data.groups as group}
                <optgroup label="{group.name}">
                    {#each group.algos as algo}
                    <option value={algo.code}>{algo.name}</option>
                    {/each}
                </optgroup>
            {/each}
        </select>
        <input type="text" placeholder="name">
        <button>save</button>
    </div>
    <Codemirror bind:value={shared.code} vimMode={shared.vimMode} errors={shared.errorLocations} onchange={changeCode} bind:colors={shared.colors}></Codemirror>
{/snippet}

{#snippet typst()}
    <MarkupArea generator={(headers) => {return new TypstVisitor('  ', headers)}} />
{/snippet}

{#snippet latex()}
    <MarkupArea generator={(headers) => {return new LatexVisitor(headers)}} />
{/snippet}

{#snippet guide()}
    <Guide />
{/snippet}

<script lang="ts">
    import Codemirror from "./Codemirror.svelte";
    import { shared } from "$lib/shared/state.svelte";
    import TabGroup from "../shared/TabGroup.svelte";
    import MarkupArea from "./MarkupArea.svelte";
    import { TypstVisitor } from "./typstVisitor";
    import { LatexVisitor } from "./latexVisitor";
    import Guide from "./Guide.md";
    import data from "$lib/assets/algorithms.json"

    let { changeCode } = $props();

    const items = [
        {
            id : 0,
            label: 'editor',
            component: editor
        },
        {
            id : 1,
            label: 'typst',
            component: typst
        },
        {
            id : 2,
            label: 'latex',
            component: latex
        },
        {
            id : 3,
            label: 'guide',
            component: guide 
        },
    ]

</script>

<style>
    .editor-wrapper {
        --height: 60vh;
        grid-column: span 7;
        grid-row: span 6;
        overflow: auto;
    }
</style>