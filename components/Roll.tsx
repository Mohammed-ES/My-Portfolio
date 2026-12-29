export default function Roll({ children }: { children: string }) {
  return <span className="roll">
    <span className="sr-only">{children}</span>
    {Array.from(children, (char,i) => <span aria-hidden="true" key={i}
      data-letter={char} style={{transitionDelay: i*14+'ms'}}>{char}</span>)}
  </span>
}
