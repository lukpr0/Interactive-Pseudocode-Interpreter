
<div class="editor-wrapper area border border-radius flex flex-column">
    <TabGroup {items} />
</div>

{#snippet editor()}
    <div>
        <select onchange={changeSelect} bind:value={selectValue}>
            <option value={USERCONTENT}>none</option>
            {#each data.groups as group}
                <optgroup label="{group.name}">
                    {#each group.algos as algo}
                    <option value={algo.name}>{algo.name}</option>
                    {/each}
                </optgroup>
            {/each}
            <optgroup label="locally saved">
                {#each localAlgorithms as algorithm (algorithm.name) }
                    <option value={algorithm.name}>{algorithm.name.replace("local.", "")}</option>
                {/each}
            </optgroup>
        </select>
        <input type="text" placeholder="name" bind:value={saveName}>
        <button onclick={saveToLocal} title="save current code to local storage">save</button>
        <button onclick={deleteLocal} title="delete currently selected script from local storage">delete</button>
        <button onclick={share} popovertarget="clipboard-info" id="share-btn">share</button>
        <input type="text" bind:value={shared.shareLink}>
        <p id="clipboard-info" popover>copied to clipboard</p>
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
    import { shared } from "#lib/shared/state.svelte.ts";
    import TabGroup from "../shared/TabGroup.svelte";
    import MarkupArea from "./MarkupArea.svelte";
    import { TypstVisitor } from "./typstVisitor";
    import { LatexVisitor } from "./latexVisitor";
    import Guide from "./Guide.md";
    import data from "#lib/assets/algorithms.json"
    import { page } from "$app/state";
    import { Codeli } from "../assets/codeli";

    const USERCONTENT = "user-content";
    let { changeCode } = $props();

    let user = $state("");
    let selectValue = $state(USERCONTENT);
    let previousValue = $state(USERCONTENT);
    let saveName = $state("");

    let localAlgorithms = $state(loadLocal())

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

    function changeSelect(e: Event) {
        let value = (e.target as HTMLSelectElement)?.value;

        if (!value) {
            console.error("no value in event")
            return;
        }

        if (value == USERCONTENT) {
            shared.code = user;
            previousValue = value;
            return;
        }

        if (previousValue == USERCONTENT) {
            user = shared.code;
        }

        previousValue = value;

        let algorithm;
        if (value.startsWith("local.")) {
            algorithm = localAlgorithms.find(v => v.name == value);
        } else {
            algorithm = data.groups
                .map(group => group.algos.find(v => v.name == value))
                .filter(v => v)[0];
        }
        shared.code = algorithm?.code ?? "";
    }

    function loadLocal(): {name: string, code: string}[] {
        const algorithmsJSON = localStorage.getItem("algorithms");
        const algorithms = algorithmsJSON ? JSON.parse(algorithmsJSON) : []
        return algorithms;
    }

    function saveToLocal(_: Event) {
        if (saveName == "") return; 
        const name =  `local.${saveName}`;
        const index = localAlgorithms.findIndex(v => v.name == name)
        if (index > 0) {
            localAlgorithms[index].code = shared.code;
        } else {
            localAlgorithms.push({
                name,
                code: shared.code
            });
        }
        localStorage.setItem("algorithms", JSON.stringify(localAlgorithms))
    }

    function deleteLocal(_: Event) {
        if (!selectValue.startsWith("local.")) return;
        const index = localAlgorithms.findIndex(v => v.name == selectValue);
        localAlgorithms.splice(index, 1);
        localStorage.setItem("algorithms", JSON.stringify(localAlgorithms));
    }
    
    function share(_: Event) {
        const url = new URL(page.url.href.replace(page.url.search, ''))

        const [compressed, size] = Codeli.compress(shared.code)
        const encoded = Codeli.numsToStr(compressed, size)

        url.searchParams.append('code', encoded)
        url.searchParams.append('size', size.toString())
        const urlString = url.toString();
        shared.shareLink = urlString
        setTimeout(() => document.getElementById("clipboard-info")?.hidePopover(), 750);
        navigator.clipboard.writeText(urlString)
    }

</script>

<style>
    .editor-wrapper {
        --height: 60vh;
        grid-column: span 7;
        grid-row: span 6;
        overflow: auto;
    }

    #share-btn {
        anchor-name: --share-button;
    }

    #clipboard-info {
        position-anchor: --share-button;
        position-area: bottom span-right;
        margin-top: 8px;
    }
</style>
