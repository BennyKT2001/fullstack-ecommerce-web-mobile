import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';


//! This is the store that will be used to store the state of the entire application.
const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false,
    }),
    devTools: true
});


export default store;

//! Here is the Global state of the application [THE MAIN BRAIN]. It is an object that contains all the states of the application. It is a single source of truth for the entire application. It is immutable, which means that it cannot be changed directly. To change the state, we need to dispatch an action that will be handled by a reducer. The reducer will then return a new state based on the action that was dispatched.