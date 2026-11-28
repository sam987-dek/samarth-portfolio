/**
 * Wraps each word in two spans so it can slide up from behind a mask.
 * The spaces stay as real text, so screen readers and copy-paste see a normal sentence.
 */
export default function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, n) => (
        <span key={n}>
          <span className="w">
            <span className="wi">{word}</span>
          </span>
          {n < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
