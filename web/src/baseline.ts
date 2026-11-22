/** Order-k n-gram baseline (add-alpha smoothing); mirrors `src/baseline.rs`. */
export class NGram {
  private counts = new Map<string, number[]>();
  private history: number[] = [];

  constructor(
    readonly vocab: number,
    readonly order = 2,
    readonly alpha = 0.1,
  ) {}

  private key(): string {
    return this.history.slice(Math.max(0, this.history.length - this.order)).join(",");
  }

  predict(): number[] {
    const c = this.counts.get(this.key());
    const p = Array.from({ length: this.vocab }, (_, i) => this.alpha + (c?.[i] ?? 0));
    const s = p.reduce((a, b) => a + b, 0);
    return p.map((x) => x / s);
  }

  /** Surprise in nats of `sym`, measured before learning from it. */
  observe(sym: number): number {
    if (!Number.isInteger(sym) || sym < 0 || sym >= this.vocab) throw new RangeError("symbol out of range");
    const surprise = -Math.log(this.predict()[sym]);
    const k = this.key();
    const c = this.counts.get(k) ?? new Array<number>(this.vocab).fill(0);
    c[sym] += 1;
    this.counts.set(k, c);
    this.history.push(sym);
    return surprise;
  }
}
