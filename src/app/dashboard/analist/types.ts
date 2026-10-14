export type Cell = string | number | boolean | null | Cell[] | { [k: string]: Cell };

export type TableItem = {
  kind: "table";
  ref: number;
  dataset_id: string;
  title: string;
  note: string | null;
  columns: string[];
  rows: Cell[][];
  row_count: number;
  truncated: boolean;
};

export type Proposal = {
  id: string;
  contact_id: string | null;
  contact_name: string | null;
  contact_phone: string | null;
  text: string;
  reason: string | null;
  status: "pending" | "approved" | "rejected" | "sent" | "manual" | "failed";
};

export type ProposalsItem = { kind: "proposals"; items: Proposal[] };

export type UiItem = TableItem | ProposalsItem;

export type Message = {
  id?: string;
  role: "user" | "assistant";
  text: string;
  ui: UiItem[];
  steps?: string[];
  pending?: boolean;
  error?: string;
  rating?: number | null;
};

export type Thread = { id: string; title: string; updated_at: string };

export type ApplyResult = { id: string; status: string; link?: string; note?: string };
