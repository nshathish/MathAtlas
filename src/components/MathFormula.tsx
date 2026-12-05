import katex from 'katex';
export default function MathFormula({
  tex,
  display = false,
}: {
  tex: string;
  display?: boolean;
}) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    output: 'htmlAndMathml',
    trust: false,
  });
  return (
    <span
      className={display ? 'formula-live' : undefined}
      style={display ? { display: 'block' } : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
export function MathText({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\$[^$]+\$)/g)
        .map((s, i) =>
          s.startsWith('$') ? <MathFormula key={i} tex={s.slice(1, -1)} /> : s,
        )}
    </>
  );
}
