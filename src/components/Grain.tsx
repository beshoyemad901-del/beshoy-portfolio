/**
 * Film grain over the whole page. One fixed layer, animated in steps so it reads
 * as grain rather than noise. Sits under the cursor and above the content.
 */
export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}
