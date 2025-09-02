// src/features/contacts/contactsService.js
import api from "../../api/axios";

export async function getContactList(vendorId) {
  const res = await api.get(`/api/ContactPersons/GetContactPersonList/${vendorId}`);
  return res.data;
}
// add post/get/delete wrappers similarly
