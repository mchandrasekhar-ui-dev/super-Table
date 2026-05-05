export interface SuperTableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  editable?: boolean;
  width?: string;
}

export interface SuperTableConfig {
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];

  sortMode?: 'single' | 'multiple';

  selectionMode?: 'single' | 'multiple';
  dataKey?: string;

  globalFilter?: boolean;
  loading?: boolean;

  scrollable?: boolean;
  scrollHeight?: string;

  expandableRows?: boolean;
  editable?: boolean;

  reorderableColumns?: boolean;
  resizableColumns?: boolean;

  columns: SuperTableColumn[];
}