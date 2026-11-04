/**
 * Explorer links for the dashboard.
 *
 * Robinhood Chain transaction links open on RobinScan (robin.etherscan.io).
 * Blockscout stays the API/read backend used by the swarm's intel readers and
 * the grader; address links keep the configured explorer.
 */
export const BROKER_TOOLS_URL = "https://brokertools.info";

export const ROBINHOOD_TX_EXPLORER_URL = "https://robin.etherscan.io";

/** RobinScan transaction page for a Robinhood Chain tx hash. */
export function txUrl(hash: string): string {
  return `${ROBINHOOD_TX_EXPLORER_URL}/tx/${hash}`;
}
