import * as React from "react";

interface Token {
  type: "comment" | "string" | "keyword" | "tag" | "number" | "prop" | "plain";
  value: string;
}

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b(?:import|export|from|default|return|function|const|let|var|type|interface|extends|true|false|null|undefined|async|await|if|else|new)\b|@(?:import|source|theme|custom-variant|layer)\b)|(<\/?[A-Za-z][A-Za-z0-9.-]*|\/>)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s)?\b)|(--[a-zA-Z0-9-]+|\b[a-zA-Z][a-zA-Z0-9-]*(?==))/g;

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      tokens.push({ type: "plain", value: code.slice(lastIndex, index) });
    }

    const [full, comment, str, keyword, tag, num, prop] = match;
    if (comment) tokens.push({ type: "comment", value: full });
    else if (str) tokens.push({ type: "string", value: full });
    else if (keyword) tokens.push({ type: "keyword", value: full });
    else if (tag) tokens.push({ type: "tag", value: full });
    else if (num) tokens.push({ type: "number", value: full });
    else if (prop) tokens.push({ type: "prop", value: full });
    else tokens.push({ type: "plain", value: full });

    lastIndex = index + full.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: "plain", value: code.slice(lastIndex) });
  }

  return tokens;
}

const TOKEN_CLASSES: Record<Token["type"], string> = {
  comment: "text-subtle-foreground italic",
  string: "text-success",
  keyword: "text-info font-medium",
  tag: "text-accent-foreground font-medium",
  number: "text-destructive",
  prop: "text-muted-foreground",
  plain: "text-foreground",
};

export function SyntaxHighlight({ code }: { code: string }) {
  const tokens = React.useMemo(() => tokenize(code), [code]);

  return (
    <>
      {tokens.map((token, idx) => (
        <span key={idx} className={TOKEN_CLASSES[token.type]}>
          {token.value}
        </span>
      ))}
    </>
  );
}
