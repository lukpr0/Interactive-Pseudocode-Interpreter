import { styleTags, tags as t } from "@lezer/highlight";

export const pseudoHighlighting = styleTags({
  "Float Int": t.number,
  "True False": t.atom,
	"Nil": t.null,
	"Function Declaration/End": t.definitionKeyword,
	"End While For If Do Then Else Repeat Until Break Continue Return": t.controlKeyword,
	"In Not Intersect Union And Or Div Mod": t.operatorKeyword,
	"String": t.string,
	"Name": t.name,
  "FunctionCall/Name Declaration/Name": t.function(t.name),
  "Comma": t.separator,
	"Dot Colon DotDot Plus Minus Multiply Divide SetDifference Less Greater LessEqual GreaterEqual Equal Unequal Assign": t.operator,
	"LBrack RBrack LBrace RBrace LParen RParen": t.paren,
	"LineComment BlockComment": t.comment
});

// A very dim/dull syntax highlighting so you have something to look at, but also to trigger you to write your own ;)
// Also shows that you can use `export let extension = [...]`, to add extensions to the "demo text" editor.
//#41e44b  4645ca
const define = "#569CD6"
const name = "#9CDCFE"
const keyword = "#C586C0"
const functionname = "#D9D9A8"
const stringliteral = "#CE9178"
const numberliteral = "#B5CEA8"
const operator = "#D4D4D4"
const comment = "#6A9955"
const paren = "#FFD700"
//const paren1 = "#179FFF"
//const paren2 = "#DA70D6"

import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
const syntax_colors = syntaxHighlighting(
  HighlightStyle.define(
    [
      { tag: t.function(t.name), color: functionname },
      { tag: t.comment, color: comment },
      { tag: t.atom, color: define },
      { tag: t.number, color: numberliteral },
			{ tag: t.string, color: stringliteral },
			{ tag: t.name, color: name},
      { tag: t.null, color: define },
      { tag: t.operator, color: operator },
      { tag: t.controlKeyword, color: keyword },
			{ tag: t.definitionKeyword, color: define },
			{ tag: t.operatorKeyword, color: define },
			{ tag: t.paren, color: paren}
    ],
  )
);

export let extensions = [syntax_colors];