const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'salespro',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createNewCustomerRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewCustomer');
}
createNewCustomerRef.operationName = 'CreateNewCustomer';
exports.createNewCustomerRef = createNewCustomerRef;

exports.createNewCustomer = function createNewCustomer(dc) {
  return executeMutation(createNewCustomerRef(dc));
};

const listAllProductsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllProducts');
}
listAllProductsRef.operationName = 'ListAllProducts';
exports.listAllProductsRef = listAllProductsRef;

exports.listAllProducts = function listAllProducts(dc) {
  return executeQuery(listAllProductsRef(dc));
};

const updateProductStockQuantityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateProductStockQuantity', inputVars);
}
updateProductStockQuantityRef.operationName = 'UpdateProductStockQuantity';
exports.updateProductStockQuantityRef = updateProductStockQuantityRef;

exports.updateProductStockQuantity = function updateProductStockQuantity(dcOrVars, vars) {
  return executeMutation(updateProductStockQuantityRef(dcOrVars, vars));
};

const listMySalesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMySales');
}
listMySalesRef.operationName = 'ListMySales';
exports.listMySalesRef = listMySalesRef;

exports.listMySales = function listMySales(dc) {
  return executeQuery(listMySalesRef(dc));
};
