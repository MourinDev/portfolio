// Janela de código do topo, igual à do banner do LinkedIn.

export function CodeWindow({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-[0_24px_60px_rgb(0_0_0/0.45)] ${className}`}
    >
      <div className="flex h-10 items-center gap-2 border-b border-line-soft px-4">
        <span className="size-3 rounded-full bg-line" />
        <span className="size-3 rounded-full bg-line" />
        <span className="size-3 rounded-full bg-line" />
        <span className="ml-3 font-mono text-sm text-faint">felipe.py</span>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[0.85rem] leading-7 text-ink-2 sm:text-sm sm:leading-7">
        <code>
          <span className="text-code-key">class</span> <span className="text-code-class">Dev</span>:{"\n"}
          {"    "}nome  = <span className="text-code-str">&quot;Felipe Moura&quot;</span>{"\n"}
          {"    "}foco  = <span className="text-code-str">&quot;Python&quot;</span>{"\n"}
          {"    "}stack = [<span className="text-code-str">&quot;TypeScript&quot;</span>, <span className="text-code-str">&quot;Next.js&quot;</span>,{"\n"}
          {"             "}<span className="text-code-str">&quot;PostgreSQL&quot;</span>]{"\n"}
          {"    "}<span className="text-faint"># só vai para produção</span>{"\n"}
          {"    "}<span className="text-faint"># o que eu entendo</span>{"\n"}
          {"    "}base  = <span className="text-code-num">True</span>
        </code>
      </pre>
      <figcaption className="sr-only">
        Trecho de código em Python que apresenta o Felipe: foco em Python, stack com TypeScript, Next.js e PostgreSQL,
        e a regra de só ir para produção o que ele entende.
      </figcaption>
    </figure>
  );
}
