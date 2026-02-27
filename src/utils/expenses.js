import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  doc,       // ✅ add this
  deleteDoc, // ✅ add this
  updateDoc  // ✅ add this
} from "firebase/firestore";
import { db } from "../firebase";

// Add expense
export const addExpense = async (userId, expense) => {
  await addDoc(collection(db, "users", userId, "expenses"), expense);
};

// Get all expenses for a user, ordered by date
export const getExpenses = async (userId) => {
  const q = query(collection(db, "users", userId, "expenses"), orderBy("date", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Add income
export const addIncome = async (userId, income) => {
  await addDoc(collection(db, "users", userId, "income"), income);
};

// Get all income for a user
export const getIncome = async (userId) => {
  const q = query(collection(db, "users", userId, "income"), orderBy("date", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Delete expense/income by ID
export const deleteRecord = async (userId, collectionName, recordId) => {
  const docRef = doc(db, "users", userId, collectionName, recordId);
  await deleteDoc(docRef);
};

// Update a record
export const updateRecord = async (userId, collectionName, recordId, updatedData) => {
  const docRef = doc(db, "users", userId, collectionName, recordId);
  await updateDoc(docRef, updatedData);
};

// ----------------------
// Monthly grouping utility
// ----------------------
export const groupByMonth = (items) => {
  const grouped = {};
  items.forEach(item => {
    const date = item.date.seconds ? new Date(item.date.seconds * 1000) : new Date(item.date);
    const month = date.toLocaleString("default", { month: "short", year: "numeric" }); // e.g., "Feb 2026"
    if (!grouped[month]) grouped[month] = 0;
    grouped[month] += item.amount;
  });
  return grouped;
};