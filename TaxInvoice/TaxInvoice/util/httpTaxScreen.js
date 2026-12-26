import axios from "axios";

const TAXES_URL =
  "https://react-native-a33f5-default-rtdb.firebaseio.com/taxInvoiceApp/taxes";

async function checkResponse(response, message) {
  if (!response.ok) {
    throw new Error(message);
  }

  return response;
}

export async function storeTax(taxData) {
  const response = await fetch(`${TAXES_URL}.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taxData),
  });

  await checkResponse(response, "Could not save the tax.");

  const data = await response.json();

  if (!data?.name) {
    throw new Error("The database did not return a tax ID.");
  }

  return data.name;
}
export async function postTax(taxData) {
  const response = await axios.post(`${TAXES_URL}.json`, taxData);

  if (!response.data?.name) {
    throw new Error("The database did not return a tax ID.");
  }
  return {
    id: response.data.name,
    ...taxData,
  };
}

export async function fetchTaxes() {
  const response = await fetch(`${TAXES_URL}.json`);
  await checkResponse(response, "Could not load taxes.");

  const data = await response.json();

  if (data === null) {
    return [];
  }

  if (typeof data !== "object" || Array.isArray(data)) {
    throw new Error("The taxes data has an unexpected format.");
  }

  return Object.entries(data).map(([id, tax]) => ({
    id,
    ...tax,
  }));
}

export async function getTaxes() {
  const response = await axios.get(`${TAXES_URL}.json`);
  const data = response.data;

  if (data === null) return [];

  if (typeof data !== "object" || Array.isArray(data)) {
    throw new Error("the taxxes data has an unexected format");
  }
  return Object.entries(data).map(([id, tax]) => ({ id, ...tax }));
}

export async function updateTax(id, taxData) {
  const response = await fetch(`${TAXES_URL}/${encodeURIComponent(id)}.json`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taxData),
  });

  await checkResponse(response, "Could not update the tax.");
}
export async function putTax(id,taxData){
  const response = await axios.put(`${TAXES_URL}/${encodeURIComponent(id)}.json`,taxData);
  return response.data;
}

export async function deleteTax(id) {
  const response = await fetch(`${TAXES_URL}/${encodeURIComponent(id)}.json`, {
    method: "DELETE",
  });

  await checkResponse(response, "Could not delete the tax.");
}
export async function deleteApiTax(id) {
  const response = await axios.delete(`${TAXES_URL}/${encodeURIComponent(id)}.json`);
  return response.data;
}
