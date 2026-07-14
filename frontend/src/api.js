/**
 * API Wrapper for connecting to the Express backend.
 * Uses relative paths as requests will be proxied during development via Vite proxy.
 * Automatically appends the local storage token to requests if available.
 */

const API_BASE = '/api/transactions';

// Retrieve auth headers automatically from local storage
function getHeaders(includeContentType = true) {
  const headers = {};
  if (includeContentType) {
    headers['Content-Type'] = 'application/json';
  }
  
  const token = localStorage.getItem('ledger_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
}

async function handleResponse(response) {
  const json = await response.json();
  if (!response.ok) {
    const errorMsg = json.error || 'Something went wrong';
    throw new Error(errorMsg);
  }
  return json.data;
}

export async function fetchTransactions() {
  const response = await fetch(API_BASE, {
    headers: getHeaders(false),
  });
  return handleResponse(response);
}

export async function createTransaction(transactionData) {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(transactionData),
  });
  return handleResponse(response);
}

export async function updateTransaction(id, transactionData) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify(transactionData),
  });
  return handleResponse(response);
}

export async function deleteTransaction(id) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    headers: getHeaders(false),
  });
  return handleResponse(response);
}
