import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userReducer';
import timerReducer from './timerReducer';
import statisticsReducer from './statisticsReducer';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
// import roomReducer from './reducers/roomReducer';
// import competitionReducer from './reducers/competitionReducer';

const persistConfig = {
    key: 'main',
    storage,
};

const reducers = combineReducers({
    user: userReducer,
    timer: timerReducer,
    statistics: statisticsReducer
});
const persistedReducer = persistReducer(persistConfig, reducers);

export default configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});
