import { electronApp, is, optimizer } from '@electron-toolkit/utils'
import { app, BrowserWindow, shell } from 'electron'
import { join } from 'path'
import icon from '../../resources/icon.png?asset'
import initAuthMec from './auth'

// Declare windows
let splashWindow: BrowserWindow | null = null
let mainWindow: BrowserWindow | null = null
//let authWindow: BrowserWindow | null = null

// Create the splash screen
function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 400,
    height: 300,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    center: true,
    resizable: false,
    webPreferences: {
      sandbox: false,
      preload: join(__dirname, '../preload/index.js')
    }
  })

  splashWindow.loadFile(join(__dirname, '../renderer/splash.html'))

  splashWindow.on('closed', () => {
    splashWindow = null
  })
}

// Create the main application window
function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })
}
/** 
// Create the authentication window
function createAuthWindow() {
  authWindow = new BrowserWindow({
    width: 600,
    height: 600,
    show: false,
    autoHideMenuBar: true,
    resizable: false,
    center: true,
    title: 'Authentication - Visitors Manager',
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  authWindow.on('ready-to-show', () => {
    authWindow?.show()
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    authWindow.loadURL(`${process.env['ELECTRON_RENDERER_URL']}/auth.html`)
  } else {
    authWindow.loadFile(join(__dirname, '../renderer/auth.html'))
  }
}
 */

// Application initialization logic
async function initializeApp() {
  // Simulate authentication check
  //  const isAuthenticated = await checkAuthStatus()

  // Close the splash screen
  if (splashWindow) splashWindow.close()

  createMainWindow()
  /**
  if (isAuthenticated) {
    createMainWindow()
  } else {
    createAuthWindow()
  } */
}

// App lifecycle
app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  // Watch for keyboard shortcuts in dev mode
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // Show the splash screen
  createSplashWindow()

  // Initialize the app after the splash screen
  initializeApp()
  initAuthMec()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createSplashWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
