# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

# RTK Query API Fetch Example

**RTK Query (Redux Toolkit Query)** を使用した API データフェッチのサンプルアプリケーションです。

## 📋 概要

このプロジェクトは、Redux Toolkit Query を使って REST API からユーザーデータを取得し、表示するシンプルな React アプリケーションです。RTK Query の基本的な使い方を学ぶための学習サンプルとして作成されています。

## 🚀 主な機能

- **自動キャッシング**: API レスポンスを自動でキャッシュし、同じデータへの重複リクエストを防止
- **ローディング状態管理**: `isLoading`, `isFetching` などの状態を自動で管理
- **エラーハンドリング**: エラー状態も自動で処理
- **Redux 統合**: Redux Toolkit とシームレスに連携

## 🛠️ 技術スタック

- **React** (TypeScript)
- **Redux Toolkit**
- **RTK Query**
- **JSONPlaceholder API** (ダミーデータ提供)

## 📁 プロジェクト構造

```
12_api_rtx_query/
├── public/
├── src/
│   ├── App.tsx          # メインアプリケーションコンポーネント
│   ├── UserList.tsx     # ユーザー一覧表示コンポーネント
│   ├── store.ts         # Redux storeの設定
│   ├── userApi.ts       # RTK Query APIエンドポイント定義
│   ├── index.tsx        # エントリーポイント
│   └── ...
├── package.json
├── tsconfig.json
└── README.md
```

## 📦 インストール

```bash
npm install
```

## 🎯 使い方

### 開発サーバーの起動

```bash
npm start
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

### ビルド

```bash
npm run build
```

## 🔑 主要ファイルの説明

### `src/userApi.ts`

RTK Query のエンドポイントを定義します。

```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
    }),
  }),
});

export const { useGetUsersQuery } = userApi;
```

### `src/store.ts`

Redux store の設定と RTK Query API の統合を行います。

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { userApi } from './userApi';

const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

export default store;
```

### `src/App.tsx`

Redux Provider でアプリケーション全体をラップします。

```typescript
import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import UserList from './UserList';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>RTK Query API Fetch Example</h1>
        <UserList />
      </div>
    </Provider>
  );
};

export default App;
```

### `src/UserList.tsx`

`useGetUsersQuery` フックを使用して API からデータを取得し、表示します。

```typescript
import React from 'react';
import { useGetUsersQuery } from './userApi';

const UserList: React.FC = () => {
  const { data: users, error, isLoading } = useGetUsersQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
```

## 🎓 RTK Query の特徴

### 1. 自動的なキャッシング

同じデータへのリクエストは自動的にキャッシュされ、不要なネットワークリクエストを削減します。

### 2. シンプルな API

フックベースの API で、使いやすく直感的です。

```typescript
const { data, error, isLoading } = useGetUsersQuery();
```

### 3. 自動的な状態管理

ローディング状態、エラー状態、データ状態を自動で管理してくれます。

### 4. TypeScript 完全サポート

型安全な API で、開発時の型チェックが可能です。

## 📊 他の API フェッチ方法との比較

| 方法              | 特徴                             | 使用ケース                   |
| ----------------- | -------------------------------- | ---------------------------- |
| **Fetch API**     | ネイティブ API、軽量             | シンプルなリクエスト         |
| **Axios**         | 人気の HTTP クライアント         | 汎用的な HTTP リクエスト     |
| **React Query**   | データフェッチング専用           | REST API との連携            |
| **RTK Query**     | Redux 統合、キャッシング強力     | Redux を使用するプロジェクト |
| **Apollo Client** | GraphQL 専用                     | GraphQL API                  |
| **Relay**         | Facebook 製 GraphQL クライアント | 大規模 GraphQL アプリ        |

## 🔍 学習ポイント

1. **RTK Query の基本セットアップ**: `createApi`, `fetchBaseQuery`
2. **エンドポイントの定義**: `builder.query` の使い方
3. **自動生成されるフック**: `useGetUsersQuery` の使用方法
4. **Redux store への統合**: middleware と reducer の設定
5. **ローディング・エラー状態の処理**: 自動的な状態管理の活用

## 📚 参考リンク

- [Redux Toolkit 公式ドキュメント](https://redux-toolkit.js.org/)
- [RTK Query 公式ドキュメント](https://redux-toolkit.js.org/rtk-query/overview)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

## 📝 ライセンス

このプロジェクトは学習目的のサンプルコードです。

## 👤 作成者

Wiredhiro
