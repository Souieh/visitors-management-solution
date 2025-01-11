import { ipcMain } from 'electron'

export const init = () => {
  ipcMain.handle('auth/login', (_event, userData) => {
    // You can store user credentials in a secure location like a file or database here
    // For simplicity, using a local file to store the data.
    const fs = require('fs')
    const path = require('path')
    const credentialsPath = path.join(__dirname, 'credentials.json')
    fs.writeFileSync(credentialsPath, JSON.stringify(userData))
    return userData
  })

  ipcMain.handle('auth/logout', () => {
    // Remove credentials or clear data
    const fs = require('fs')
    const path = require('path')
    const credentialsPath = path.join(__dirname, 'credentials.json')
    if (fs.existsSync(credentialsPath)) {
      fs.unlinkSync(credentialsPath) // Clear credentials file
    }
    return null
  })

  ipcMain.handle('auth/getUser', () => {
    // Retrieve stored user credentials
    const fs = require('fs')
    const path = require('path')
    const credentialsPath = path.join(__dirname, 'credentials.json')
    if (fs.existsSync(credentialsPath)) {
      const userData = fs.readFileSync(credentialsPath, 'utf8')
      return JSON.parse(userData)
    }
    return null
  })
}
