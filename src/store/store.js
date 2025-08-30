import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import tasksReducer from './tasksSlice'
import authReducer from './authSlice'

// Combine reducers
const rootReducer = combineReducers({
  tasks: tasksReducer,
  auth: authReducer
})

// Redux-persist configuration
const persistConfig = {
  key: 'taskflow-root',
  storage,
  whitelist: ['tasks', 'auth'] // Persist both tasks and auth slices
}

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
})

// Create persistor
export const persistor = persistStore(store)

