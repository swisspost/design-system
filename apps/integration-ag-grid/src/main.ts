import '@swisspost/design-system-styles/post-default.css';
import './styles.css';

import {
  AllCommunityModule,
  ModuleRegistry,
  ValidationModule,
  createGrid,
  type ColDef,
  type GridApi,
  type GridOptions,
} from 'ag-grid-community';
import { swissPostTheme } from '@swisspost/design-system-theme-ag-grid';

import { products, type Product } from './data';

declare global {
  interface Window {
    gridApi?: GridApi<Product>;
  }
}

// Since v36, ValidationModule is no longer part of AllCommunityModule
ModuleRegistry.registerModules([AllCommunityModule, ValidationModule]);

/**
 * Query parameters to render the different states under test:
 * - `?rtl` renders the grid right-to-left
 * - `?overlay=loading` shows the loading overlay
 * - `?overlay=no-rows` shows the no-rows overlay
 */
const params = new URLSearchParams(window.location.search);
const rtl = params.has('rtl');
const overlay = params.get('overlay');

const priceFormatter = new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF' });

const columnDefs: ColDef<Product>[] = [
  { field: 'id', headerName: 'ID', pinned: 'left', width: 100, filter: 'agNumberColumnFilter' },
  { field: 'name', headerName: 'Product', minWidth: 200 },
  { field: 'category', headerName: 'Category' },
  {
    field: 'price',
    headerName: 'Price',
    filter: 'agNumberColumnFilter',
    valueFormatter: ({ value }) => (typeof value === 'number' ? priceFormatter.format(value) : ''),
  },
  { field: 'quantity', headerName: 'Quantity', filter: 'agNumberColumnFilter' },
  { field: 'deliveryDate', headerName: 'Delivery date', filter: 'agDateColumnFilter' },
  { field: 'status', headerName: 'Status', pinned: 'right', width: 140 },
];

const gridOptions: GridOptions<Product> = {
  theme: swissPostTheme,
  columnDefs,
  defaultColDef: {
    flex: 1,
    minWidth: 140,
    sortable: true,
    resizable: true,
    filter: 'agTextColumnFilter',
    floatingFilter: true,
  },
  rowData: overlay === 'no-rows' ? [] : products,
  loading: overlay === 'loading',
  getRowId: ({ data }) => String(data.id),
  rowSelection: { mode: 'multiRow' },
  pagination: true,
  paginationPageSize: 10,
  paginationPageSizeSelector: [10, 20, 50],
  enableRtl: rtl,
  // no row animations, so the DOM is stable for tests
  animateRows: false,
};

const container = document.querySelector<HTMLElement>('#grid');
if (!container) throw new Error('Grid container #grid not found');

document.documentElement.dir = rtl ? 'rtl' : 'ltr';
document.querySelector('#ag-grid-version')!.textContent = AllCommunityModule.version;
document.body.dataset.agGridVersion = AllCommunityModule.version;

window.gridApi = createGrid(container, gridOptions);
