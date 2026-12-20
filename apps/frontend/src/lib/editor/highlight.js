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

const code_define = "#569CD6";
const code_name = "#9CDCFE";
const code_keyword = "#C586C0";
const code_functionname = "#D9D9A8";
const code_stringliteral = "#CE9178";
const code_numberliteral = "#B5CEA8";
const code_operator = "#D4D4D4";
const code_comment = "#6A9955";
const code_paren = "#FFD700";
//const paren1 = "#179FFF"
//const paren2 = "#DA70D6"

import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
const code  = syntaxHighlighting(
  HighlightStyle.define(
    [
      { tag: t.function(t.name), color: code_functionname },
      { tag: t.comment, color: code_comment },
      { tag: t.atom, color: code_define },
      { tag: t.number, color: code_numberliteral },
			{ tag: t.string, color: code_stringliteral },
			{ tag: t.name, color: code_name},
      { tag: t.null, color: code_define },
      { tag: t.operator, color: code_operator },
      { tag: t.controlKeyword, color: code_keyword },
			{ tag: t.definitionKeyword, color: code_define },
			{ tag: t.operatorKeyword, color: code_define },
			{ tag: t.paren, color: code_paren}
    ],
  )
);

export let code_extensions = [code];


const monokai_cyan = "#56C2D6";
const monokai_foreground  = "#F8F8F2";
const monokai_green = "#82B414";
const monokai_purple = "#8C54FE";
const monokai_red = "#F92672";
const monokai_white = "#CCCCC6";
const monokai_yellow = "#FD971F";

const monokai = syntaxHighlighting(
  HighlightStyle.define(
    [
      { tag: t.function(t.name), color: monokai_green },
      { tag: t.comment, color: monokai_foreground },
      { tag: t.atom, color: monokai_purple },
      { tag: t.number, color: monokai_purple },
			{ tag: t.string, color: monokai_yellow },
			{ tag: t.name, color: monokai_white },
      { tag: t.null, color: monokai_purple },
      { tag: t.operator, color: monokai_red },
      { tag: t.controlKeyword, color: monokai_red },
			{ tag: t.definitionKeyword, color: monokai_cyan },
			{ tag: t.operatorKeyword, color: monokai_red },
			{ tag: t.paren, color: code_paren}
    ],
  )
);

export let monokai_extensions = [monokai];


const eclipse_purple = "#7F0055";
const eclipse_blue = "#2A00FF";
const eclipse_brown = "#6A3E3E";
const eclipse_light_green = "#319331";
const eclipse_dark_green = "#3F7F5F";
const eclipse_pink = "#DD2867";
const eclipse_grey = "#878787";
const eclipse_black = "#000000";

const eclipse = syntaxHighlighting(
  HighlightStyle.define(
    [
      { tag: t.function(t.name), color: eclipse_grey, },
      { tag: t.comment, color: eclipse_dark_green },
      { tag: t.atom, color: eclipse_pink },
      { tag: t.number, color: eclipse_black },
			{ tag: t.string, color: eclipse_blue },
			{ tag: t.name, color: eclipse_brown, fontStyle: "italic" },
      { tag: t.null, color: eclipse_blue },
      { tag: t.operator, color: eclipse_black },
      { tag: t.controlKeyword, color: eclipse_purple, fontWeight: "bold"},
			{ tag: t.definitionKeyword, color: eclipse_purple, fontWeight: "bold" },
			{ tag: t.operatorKeyword, color: eclipse_purple, fontWeight: "bold" },
			{ tag: t.paren, color: eclipse_light_green}
    ],
  )
);

export let eclipse_extensions = [eclipse];

const none = syntaxHighlighting(
  HighlightStyle.define(
    [], { all: {color: "var(--text)"}}
  ),
);

export let none_extensions = [none];