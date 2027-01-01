<canvas id="canvas" width={WIDTH} height={HEIGHT} bind:this={canvas}></canvas>

<button onclick={() => draw(true, true)}>Redraw</button>

<script lang="ts">
    import { onMount } from "svelte";
    import { Graph, SimulatedAnnealingSolver, Vector, Node, Edge } from "@interactive-pseudo/graph";
    import { shared } from "#lib/shared/state.svelte.ts";
    import type { Solver } from "@interactive-pseudo/graph/dist/Solver";

    let { graph }: { graph: Graph } = $props()

    const [WIDTH, HEIGHT] = [1280, 1000];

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

    function line(from: Vector, to: Vector, labelText?: string) {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        if (labelText) label(from, to, labelText);
    }
    
    function curve(from: Vector, to: Vector) {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const d = to.diff(from);
        const firstThird = new Vector((2*from.x + to.x)/3, (2*from.y + to.y)/3);
        const secondThird = new Vector((from.x + 2*to.x)/3, (from.y + 2*to.y)/3);
        const factor = 0.08;
        const offsetDir = new Vector(1, -d.x/d.y);
        const sign = d.y > 0 ? 1 : - 1; //make curving direction equal for all curves
        const offset = offsetDir.mult(sign * factor / offsetDir.abs() * d.abs())
        const cp1 = offset.add(firstThird);
        const cp2 = offset.add(secondThird);
        ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, to.x, to.y);
        ctx.stroke();
    }

    
    function curvedArrow(from: Vector, to: Vector, labelText?: string) {
        const d = to.diff(from);
        const len = d.abs();
        const end = to.add(d.mult(-30/len));
        curve(from, end);

        const mid = new Vector((from.x + 2 * to.x) / 3, (from.y + 2 * to.y) / 3)
        const offsetDir = new Vector(1, -d.x / d.y);
        const sign = d.y > 0 ? 1 : -1;
        const factor = 0.08
        const offset = offsetDir.mult(sign * factor * d.abs() / offsetDir.abs());
        const cp = mid.add(offset);
        const tipDir = to.diff(cp);
        arrowTip(end, tipDir);

        if (labelText) label(from.add(offset), to.add(offset), labelText);
    }
    
    function arrow(from: Vector, to: Vector, labelText?: string) {
        const d = to.diff(from)
        const len = d.abs();
        const end = to.add(d.mult(-30 / len));
        line(from, end);
        arrowTip(end, d);
        
        if (labelText) label(from, to, labelText);
    }

    function arrowTip(end: Vector, direction: Vector) {
        const alpha = 5 / 6 * Math.PI
        const tipLineLength = 30 / direction.abs();
        const tipEnd1 = end.add(rotate(direction, alpha).mult(tipLineLength));
        const tipEnd2 = end.add(rotate(direction, -alpha).mult(tipLineLength));
        line(end, tipEnd1);
        line(end, tipEnd2);
    }

    function label(from: Vector, to: Vector, label: string) {
        const d = to.diff(from);
        const mid = new Vector((from.x + to.x) / 2, (from.y + to.y) / 2);
        const offsetDir = new Vector(1, -d.x / d.y);
        const sign = d.y > 0 ? 1 : -1;
        const factor = 15;
        const offset = offsetDir.mult(sign * factor / offsetDir.abs());
        const cp = mid.add(offset);
        const text = ctx.measureText(label);
        ctx.lineWidth = 1;
        ctx.font = "25px sans-serif";
        ctx.fillText(label, cp.x - text.width / 2, cp.y + text.emHeightAscent / 2);
    }

    function setEdgeColor(edge: Edge) {
        const edgeColor = edge.color ?? "black"
        ctx.fillStyle = edgeColor
        ctx.strokeStyle = edgeColor;
    }

    function drawEdges(G: Graph, positions: Map<Node, Vector>) {
        const directedGraph = G.allEdges().map(edge => edge.to.edges.find(other => other.to == edge.from && edge.distance == other.distance)).some(x => !x);
        const weighted = G.allEdges().some(edge => edge.distance != 1)
        const drawnEdges = new Set();
        for (const edge of G.allEdges()) {
            let otherKey = `${edge.to.label}-${edge.from.label}`
            // don't draw edge for undirected graph if 
            // 1) reverse edge has been drawn already 
            // 2) if edge has no color (to not draw as black if the other edge has a color)
            if (!directedGraph && (drawnEdges.has(otherKey) || edge.color == undefined)) {
                continue;
            }
            drawnEdges.add(`${edge.from.label}-${edge.to.label}`);
            const fromPosition = positions.get(edge.from)!;
            const toPosition = positions.get(edge.to)!;
            setEdgeColor(edge);
            const label = weighted ? `${edge.distance}` : undefined;
            if (!directedGraph) {
                line(fromPosition, toPosition, label);
            } else if (edge.to.edges.find(e => e.to == edge.from)) {
                curvedArrow(fromPosition, toPosition, label);
            } else {
                arrow(fromPosition, toPosition, label);
            }
        }
    }

    function drawNode(position: Vector, label: string, color: string | undefined) {
        ctx.strokeStyle = color ?? "black";
        ctx.lineWidth = 3;
        filledCircle(position.x, position.y, 30);

        ctx.fillStyle = color ?? "black";
        ctx.lineWidth = 1;
        ctx.font = "25px sans-serif";
        const text = ctx.measureText(label);
        ctx.fillText(label, position.x - text.width/2, position.y + text.emHeightAscent/2);

    }

    function drawNodes(G: Graph, positions: Map<Node, Vector>) {
        for (const node of G.nodes.values()) {
            const position = positions.get(node)!;
            drawNode(position, node.label, node.color);
        }
    }

    function drawGraph(G: Graph, positions: Map<Node, Vector>) {
        ctx.lineWidth = 3;
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        drawEdges(G, positions);
        drawNodes(G, positions);
    }

    function rotate(vector: Vector, angle: number): Vector {
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        return new Vector(vector.x * cos - vector.y * sin, vector.x * sin + vector.y * cos);

    }


</script>


