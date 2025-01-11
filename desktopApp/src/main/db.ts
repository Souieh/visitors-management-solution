import PouchDB from 'pouchdb'
//@ts-ignore
import PouchAuth from 'pouchdb-authentication'
//@ts-ignore
import CryptoJS from 'crypto-js'

PouchDB.plugin(PouchAuth)

// Encrypt and decrypt utility
const encrypt = (text: string, secret: string): string => {
  return CryptoJS.AES.encrypt(text, secret).toString()
}

const decrypt = (encryptedText: string, secret: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedText, secret)
  return bytes.toString(CryptoJS.enc.Utf8)
}

// Initialize a secure local database
const db = new PouchDB('app-db', { adapter: 'websql' })

// Encryption secret (you can generate and save securely for the app session)
const ENCRYPTION_SECRET = 'my-secret-key'

// Add a secure document
export const addSecureDoc = async (id: string, data: object) => {
  const encryptedData = encrypt(JSON.stringify(data), ENCRYPTION_SECRET)
  return db.put({ _id: id, data: encryptedData })
}

// Get and decrypt a document
export const getSecureDoc = async (id: string) => {
  const doc = await db.get(id)
  return JSON.parse(decrypt(doc.data, ENCRYPTION_SECRET))
}

// Delete a document
export const deleteDoc = async (id: string) => {
  const doc = await db.get(id)
  return db.remove(doc)
}

export default db
