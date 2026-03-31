import { initializeApp, getApps, cert, type ServiceAccount } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const COLLECTION_LEADS = 'leads';

function getFirestoreDb() {
  if (getApps().length > 0) {
    return getFirestore();
  }
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }
  try {
    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      } as ServiceAccount),
    });
    return getFirestore();
  } catch (err) {
    console.error('Firebase init error:', err);
    return null;
  }
}

const db = getFirestoreDb();

export interface LeadPayload {
  type: 'contact' | 'special_offer';
  form: Record<string, string | undefined>;
  campaign?: Record<string, string>;
}

/** Remove undefined values so Firestore accepts the document */
function withoutUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Record<string, unknown>;
}

export async function saveLead(payload: LeadPayload): Promise<string | null> {
  if (!db) return null;
  try {
    const doc: Record<string, unknown> = {
      type: payload.type,
      form: withoutUndefined(payload.form as Record<string, unknown>),
      createdAt: new Date().toISOString(),
    };
    if (payload.campaign != null && Object.keys(payload.campaign).length > 0) {
      doc.campaign = payload.campaign;
    }
    const docRef = await db.collection(COLLECTION_LEADS).add(doc);
    return docRef.id;
  } catch (err) {
    console.error('Firestore saveLead error:', err);
    return null;
  }
}
