<div id="" class="flex flex-item flex-column">
<Option name="generate-header" bind:checked={checked}>Generate imports?</Option>
<textarea class="flex-item" readonly style:resize="none">
{code}
</textarea>
</div>

<script lang="ts">
    import Option from "#lib/shared/Option.svelte";
  import { shared } from "#lib/shared/state.svelte.ts";

    let checked = $state(true);

    let { 
        type,
    }: {
        type: "typst" | "latex",
    } = $props();
    
    let markup = $derived(type == "typst" ? shared.markup.typst : shared.markup.latex)
    let code = $derived(`${checked ? markup.headers : ""}${markup.code}`)

</script>

<style>
    textarea {
        height: 100%;
    }
</style>
