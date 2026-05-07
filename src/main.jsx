// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/global.css'
import App from './App'
import { AuthProvider }    from './context/AuthContext'
import { UserProvider }    from './context/UserContext'
import { DoctorProvider }  from './context/DoctorContext'
import { StoriesProvider } from './context/StoriesContext'
import { ChatProvider }    from './context/ChatContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <UserProvider>
        <DoctorProvider>
          <StoriesProvider>
            <ChatProvider>
              <App />
            </ChatProvider>
          </StoriesProvider>
        </DoctorProvider>
      </UserProvider>
    </AuthProvider>
  </React.StrictMode>
)
