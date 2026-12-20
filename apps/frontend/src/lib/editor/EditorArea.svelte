
<div class="editor-wrapper area border border-radius flex flex-column">
    <TabGroup {items} />
</div>

{#snippet editor()}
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