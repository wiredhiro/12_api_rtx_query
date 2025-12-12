// store.ts
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { userApi } from './userApi';

const store = configureStore({
  reducer: {
    // RTK QueryのAPI slice reducerを追加
    [userApi.reducerPath]: userApi.reducer,
  },
  // 中間ウェアとして、RTK Queryのミドルウェアを追加
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

// APIの自動リフレッシュやキャッシュ管理用のリスナーを設定
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
