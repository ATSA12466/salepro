import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateNewCustomerData {
  customer_insert: Customer_Key;
}

export interface Customer_Key {
  id: UUIDString;
  __typename?: 'Customer_Key';
}

export interface ListAllProductsData {
  products: ({
    id: UUIDString;
    name: string;
    price: number;
  } & Product_Key)[];
}

export interface ListMySalesData {
  sales: ({
    id: UUIDString;
    saleDate: TimestampString;
    totalAmount: number;
  } & Sale_Key)[];
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface SaleItem_Key {
  id: UUIDString;
  __typename?: 'SaleItem_Key';
}

export interface Sale_Key {
  id: UUIDString;
  __typename?: 'Sale_Key';
}

export interface UpdateProductStockQuantityData {
  product_update?: Product_Key | null;
}

export interface UpdateProductStockQuantityVariables {
  id: UUIDString;
  quantity: number;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateNewCustomerRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateNewCustomerData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateNewCustomerData, undefined>;
  operationName: string;
}
export const createNewCustomerRef: CreateNewCustomerRef;

export function createNewCustomer(): MutationPromise<CreateNewCustomerData, undefined>;
export function createNewCustomer(dc: DataConnect): MutationPromise<CreateNewCustomerData, undefined>;

interface ListAllProductsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllProductsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllProductsData, undefined>;
  operationName: string;
}
export const listAllProductsRef: ListAllProductsRef;

export function listAllProducts(): QueryPromise<ListAllProductsData, undefined>;
export function listAllProducts(dc: DataConnect): QueryPromise<ListAllProductsData, undefined>;

interface UpdateProductStockQuantityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProductStockQuantityVariables): MutationRef<UpdateProductStockQuantityData, UpdateProductStockQuantityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProductStockQuantityVariables): MutationRef<UpdateProductStockQuantityData, UpdateProductStockQuantityVariables>;
  operationName: string;
}
export const updateProductStockQuantityRef: UpdateProductStockQuantityRef;

export function updateProductStockQuantity(vars: UpdateProductStockQuantityVariables): MutationPromise<UpdateProductStockQuantityData, UpdateProductStockQuantityVariables>;
export function updateProductStockQuantity(dc: DataConnect, vars: UpdateProductStockQuantityVariables): MutationPromise<UpdateProductStockQuantityData, UpdateProductStockQuantityVariables>;

interface ListMySalesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySalesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMySalesData, undefined>;
  operationName: string;
}
export const listMySalesRef: ListMySalesRef;

export function listMySales(): QueryPromise<ListMySalesData, undefined>;
export function listMySales(dc: DataConnect): QueryPromise<ListMySalesData, undefined>;

