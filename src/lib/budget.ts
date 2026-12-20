/**
 * Campaign budget + ClipBlox management fee rules.
 *
 * - The minimum campaign budget is MIN_CAMPAIGN_BUDGET ($1,000 USD).
 * - ClipBlox charges a management fee of MANAGEMENT_FEE_RATE (25%) of the
 *   campaign budget. The fee is separate from the creator campaign budget.
 */

export const MIN_CAMPAIGN_BUDGET = 1000;
export const MAX_CAMPAIGN_BUDGET = 10_000_000;
export const MANAGEMENT_FEE_RATE = 0.25;

/** Parses "$2,000", "2,000", "2000", "2000.50" → 2000. Returns null when unparseable. */
export function parseBudgetAmount(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned || (cleaned.match(/\./g)?.length ?? 0) > 1) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) return null;
  return Math.round(value * 100) / 100;
}

/** 1250.5 → "$1,250.50", 1250 → "$1,250" */
export function formatUsd(amount: number): string {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export type BudgetFeeInfo = {
  /** Numeric campaign budget in USD (null when nothing valid is selected yet). */
  amount: number | null;
  /** 25% management fee in USD (null when the amount is unknown). */
  fee: number | null;
  /** True when the selection is open-ended ("$25,000+"). */
  openEnded: boolean;
};

const OPEN_ENDED_SUFFIX = "+";

/**
 * Resolves the campaign amount + 25% management fee for an inquiry budget.
 * `option` is a value from INQUIRY_BUDGETS; `custom` is the free-form amount
 * used when the option is "Custom amount".
 */
export function resolveBudgetFee(option: string, custom?: string | null): BudgetFeeInfo {
  if (option === "Custom amount") {
    const amount = parseBudgetAmount(custom);
    return { amount, fee: amount === null ? null : feeFor(amount), openEnded: false };
  }
  const openEnded = option.trim().endsWith(OPEN_ENDED_SUFFIX);
  const amount = parseBudgetAmount(option);
  return { amount, fee: amount === null ? null : feeFor(amount), openEnded };
}

/** The 25% management fee for a campaign budget. */
export function feeFor(amount: number): number {
  return Math.round(amount * MANAGEMENT_FEE_RATE * 100) / 100;
}

/** "$25,000+" → "$6,250+", "$1,000" → "$250" */
export function formatFee(fee: number, openEnded = false): string {
  return `${formatUsd(fee)}${openEnded ? OPEN_ENDED_SUFFIX : ""}`;
}

/** Human-readable budget text for emails + admin records. */
export function describeBudget(option: string, custom?: string | null): string {
  const { amount, fee, openEnded } = resolveBudgetFee(option, custom);
  const budgetText =
    option === "Custom amount" && amount !== null ? `Custom amount (${formatUsd(amount)})` : option;
  if (fee === null) return budgetText;
  return `${budgetText} · management fee (25%): ${formatFee(fee, openEnded)}`;
}
