import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface Ad {
  id?: string;
  title: string;
  description: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  status: 'active' | 'sold' | 'moderated';
  createdAt?: any;
  updatedAt?: any;
}

export const adService = {
  async testConnection() {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error: any) {
      if (error.message?.includes('the client is offline')) {
        console.error("Please check your Firebase configuration.");
      }
    }
  },

  async getAds(filters?: any) {
    const path = 'ads';
    try {
      let q = query(collection(db, path), where('status', '==', 'active'), orderBy('createdAt', 'desc'));
      
      // Basic filtering support can be added here with more queries
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ad));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  async getAd(id: string) {
    const path = `ads/${id}`;
    try {
      const docSnap = await getDoc(doc(db, 'ads', id));
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Ad;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async createAd(ad: Omit<Ad, 'id' | 'status' | 'createdAt' | 'updatedAt'>) {
    const path = 'ads';
    try {
      const newAd = {
        ...ad,
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, path), newAd);
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async updateAd(id: string, updates: Partial<Ad>) {
    const path = `ads/${id}`;
    try {
      const ref = doc(db, 'ads', id);
      await updateDoc(ref, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteAd(id: string) {
    const path = `ads/${id}`;
    try {
      await deleteDoc(doc(db, 'ads', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }
};
