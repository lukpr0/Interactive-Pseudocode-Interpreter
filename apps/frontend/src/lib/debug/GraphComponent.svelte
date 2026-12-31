<canvas id="canvas" width={WIDTH} height={HEIGHT} bind:this={canvas}></canvas>

<button onclick={() => draw(true, true)}>Redraw</button>

<script lang="ts">
    import { onMount } from "svelte";
    import { Graph, SimulatedAnnealingSolver, Vector, Node } from "@interactive-pseudo/graph";
    import { shared } from "#lib/shared/state.svelte.ts";
    import type { Solver } from "@interactive-pseudo/graph/dist/Solver";

    let { graph }: { graph: Graph } = $props()

    const [WIDTH, HEIGHT] = [1280, 1000];

    type Point = { x: number, y: number };

    let canvas: HTMLCanvasElement;
    let ctx: CanvasRenderingContext2D;
    let solver: Solver | undefined;


    onMount(() => {
        canvas = document.querySelector<HTMLCanvasElement>("#canvas")!
        ctx = canvas.getContext("2d")!
        shared.updateGraph = draw;
        draw(true);
    });


    function draw(update: boolean, reset?: boolean) {
        if (!solver || shared.resetGraph || reset) {
            const config = {
                iterations: 15000,
                electric: 10,
                startTemp: 500,
                coolingRate: 0.997,
                stepSize: 0.3,
            }
            solver = new SimulatedAnnealingSolver(graph, config);
        }

        if (update) {
            solver.solve();
        }

        let rescaled = solver.rescale(WIDTH, HEIGHT);
        ctx.fillStyle = "white"
        ctx.fillRect(0, 0, WIDTH, HEIGHT)
        drawGraph(graph, rescaled)
    }

    function filledCircle(x: number, y: number, radius: number) {
        ctx.fillStyle = "white"
        ctx.beginPath();
        ctx.arc(x, y, radius, 2*Math.PI, 0);
        ctx.fill();
        ctx.stroke();
    }

    function line(from: Point, to: Point, labelText?: string) {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        if (labelText) label(from, to, labelText);
    }
    
    function curve(from: Point, to: Point) {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const d = delta(from, to)
        const firstThird = point((2*from.x + to.x)/3, (2*from.y + to.y)/3)
        const secondThird = point((from.x + 2*to.x)/3, (from.y + 2*to.y)/3)
        const factor = 0.08;
        const offsetDir = {x: 1, y: -d.x/d.y};
        const sign = d.y > 0 ? 1 : - 1; //make curving direction equal for all curves
        const offset = scale(offsetDir, sign*factor/length(offsetDir) * length({x: d.x, y: d.y}))
        const cp1 = translate(offset, firstThird);
        const cp2 = translate(offset, secondThird);
        ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, to.x, to.y);
        ctx.stroke();
    }

    
    function curvedArrow(from: Point, to: Point, labelText?: string) {
        let d = delta(from, to);
        let len = length(d);
        let end = translate(to, scale(d, -30/len));
        curve(from, end);

        let mid = point((from.x + 2*to.x)/3, (from.y + 2*to.y)/3)
        let offsetDir = point(1, -d.x/d.y);
        let sign = d.y > 0 ? 1 : -1;
        let factor = 0.08
        let offset = scale(offsetDir, sign * factor * length(d) / length(offsetDir))
        let cp = translate(mid, offset)
        let tipDir = delta(cp, to)
        arrowTip(end, tipDir);

        if (labelText) label(translate(from, offset), translate(to, offset), labelText);
    }
    
    function arrow(from: Point, to: Point, labelText?: string) {
        let d = delta(from, to);
        let len = length(d);
        let end = translate(to, scale(d, -30/len));
        line(from, end);
        arrowTip(end, d)
        
        if (labelText) label(from, to, labelText);
    }

    function arrowTip(end: Point, direction: Point) {
        let alpha = 5 / 6 * Math.PI
        let tipLineLength = 30 / length(direction);
        let tipEnd1 = translate(end, scale(rotate(direction, alpha), tipLineLength))
        let tipEnd2 = translate(end, scale(rotate(direction, -alpha), tipLineLength))
        line(end, tipEnd1);
        line(end, tipEnd2);
    }

    function label(from: Point, to: Point, label: string) {
        let d = delta(from, to);
        let mid = point((from.x + to.x)/2, (from.y + to.y)/2);
        let offsetDir = point(1, -d.x/d.y);
        let sign = d.y > 0 ? 1 : -1;
        let factor = 15;
        let offset = scale(offsetDir, sign * factor / length(offsetDir));
        let cp = translate(mid, offset)
        let text = ctx.measureText(label);
        ctx.lineWidth = 1;
        ctx.font = "25px sans-serif";
        ctx.fillText(label, cp.x - text.width/2, cp.y + text.emHeightAscent/2);
    }

    function drawGraph(G: Graph, positions: Map<Node, Vector>) {
        ctx.lineWidth = 3;
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        const directedGraph = G.allEdges().map(edge => edge.to.edges.find(other => other.to == edge.from && edge.distance == other.distance)).some(x => !x);
        const weighted = G.allEdges().some(edge => edge.distance != 1)
        const drawnEdges = new Set();
        for (const edge of G.allEdges()) {
            let other = `${edge.to.label}-${edge.from.label}`
            if (!directedGraph && drawnEdges.has(other)) {
                continue;
            }
            drawnEdges.add(`${edge.from.label}-${edge.to.label}`);
            let fromPosition = positions.get(edge.from)!;
            let toPosition = positions.get(edge.to)!;
            const edgeColor = edge.color ?? "black"
            ctx.fillStyle = edgeColor
            ctx.strokeStyle = edgeColor;
            const label = weighted ? `${edge.distance}` : undefined;
            if (!directedGraph) {
                line(fromPosition, toPosition, label);
            } else if (edge.to.edges.find(e => e.to == edge.from)) {
                curvedArrow(fromPosition, toPosition, label);
            } else {
                arrow(fromPosition, toPosition, label);
            }
        }
        for (const node of G.nodes.values()) {
            let position = positions.get(node)!;
            let x = position.x;
            let y = position.y;
            ctx.strokeStyle = node.color ?? "black";
            ctx.lineWidth = 3;
            filledCircle(x, y, 30);
            ctx.fillStyle = node.color ?? "black";
            ctx.lineWidth = 1;
            ctx.font = "25px sans-serif";
            let text = ctx.measureText(node.label);
            ctx.fillText(node.label, position.x - text.width/2, position.y + text.emHeightAscent/2);
        }
    }

    function length(point: Point): number {
        return Math.sqrt(point.x*point.x + point.y * point.y)
    }

    function scale(point: Point, factor: number) {
        return {
            x: point.x * factor,
            y: point.y * factor
        }
    }

    function translate(point: Point, by: Point): Point {
        return {
            x: point.x + by.x,
            y: point.y + by.y,
        }
    }

    function point(x: number, y: number): Point {
        return { x, y }
    }

    function delta(from: Point, to: Point): Point {
        return {
            x: to.x - from.x,
            y: to.y - from.y
        }
    }
    
    function rotate(point: Point, angle: number): Point {
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        return {
            x: point.x * cos - point.y * sin,
            y: point.x * sin + point.y * cos
        }
    }


</script>


