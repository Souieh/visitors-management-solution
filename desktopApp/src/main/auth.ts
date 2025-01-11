import { ipcMain } from 'electron'
import Datastore from 'nedb' // Using NeDB for a secure, non-relational database
import path from 'path'

// Path to the NeDB database file
const dbPath = path.join(__dirname, 'auth.db')

// Initialize the NeDB database
const db = new Datastore({ filename: dbPath, autoload: true })

// Define the UserData interface
interface UserData {
  [key: string]: any // Adjust this type based on your expected user data structure
}

// Ensure only one user record exists in the database
const ensureSingleUser = async (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.count({}, (err: any, count: any) => {
      if (err) return reject(err)
      if (count > 1) {
        db.remove({}, { multi: true }, (err: any) => {
          if (err) return reject(err)
          resolve()
        })
      } else {
        resolve()
      }
    })
  })
}

// Helper to get the user data
const getUserData = (): Promise<UserData | null> => {
  return new Promise((resolve, reject) => {
    db.findOne({}, (err: any, doc: any) => {
      if (err) return reject(err)
      resolve(doc ? doc.data : null)
    })
  })
}

// Helper to set the user data
const setUserData = async (userData: UserData): Promise<any> => {
  await ensureSingleUser()
  return new Promise((resolve, reject) => {
    db.insert({ data: userData }, (err: any, newDoc: any) => {
      if (err) return reject(err)
      resolve(newDoc)
    })
  })
}

// Helper to remove the user data
const removeUserData = (): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.remove({}, { multi: true }, (err: any, numRemoved: any) => {
      if (err) return reject(err)
      resolve(numRemoved)
    })
  })
}
const initAuthMec = () => {
  // Handle storing user data
  ipcMain.handle('auth:set-user', async (_event, userData: UserData) => {
    await setUserData(userData)
  })

  // Handle retrieving user data
  ipcMain.handle('auth:get-user', async (): Promise<UserData | null> => {
    return await getUserData()
  })

  // Handle removing user data
  ipcMain.handle('auth:remove-user', async () => {
    await removeUserData()
  })
}

export default initAuthMec
