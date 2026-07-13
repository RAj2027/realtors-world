export interface CardItem {
  id: string | number;
  title: string;
  src: string;
  description?: string;
  /** Large statistic displayed in bottom-right of card (e.g. "95%") */
  stat?: string;
  /** Numeric value for NumberTicker animation (e.g. 95, 2500, 30) */
  statValue?: number;
  /** Suffix appended outside the NumberTicker (e.g. "%", "+") */
  statSuffix?: string;
  /** Optional prefix prepended outside the NumberTicker (e.g. "$") */
  statPrefix?: string;
  /** Label below the stat (e.g. "Client Satisfaction") */
  statLabel?: string;
}
