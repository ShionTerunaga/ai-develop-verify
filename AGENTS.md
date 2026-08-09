# エージェント向けガイド

このリポジトリで TypeScript、React、Next.js の実装を変更するときは、
`.agents/skills/develop-ai-dev-verify-2/SKILL.md` と必要な参照資料を読んでください。

## ディレクトリ構成

```text
.
├── AGENTS.md                    # リポジトリ全体の構成と必須ルール
├── package.json                 # app/ のコマンドを委譲するルートスクリプト
├── scripts/                     # 品質チェックと規約監査の実行スクリプト
├── .agents/skills/
│   └── develop-ai-dev-verify-2/ # Codex が利用するプロジェクト専用 skill
└── app/                         # Next.js アプリケーション
    ├── public/                  # 静的ファイル
    ├── src/
    │   ├── app/                 # App Router のページ、layout、ページ専用 UI
    │   ├── components/          # アプリ全体で使うドメイン寄りのコンポーネント
    │   ├── features/            # 機能単位の model、service、components、公開 API
    │   ├── lib/ui/              # 汎用 UI プリミティブとデザイン部品
    │   ├── services/            # 機能に依存しない通信などの基盤処理
    │   ├── shared/              # 設定、エラー、型、テーマ、文言
    │   ├── stories/             # Storybook stories
    │   └── __test__/            # src/ の分類に対応した Vitest テスト
    ├── next.config.ts           # Next.js と Vanilla Extract の設定
    ├── tsconfig.json            # strict TypeScript と @/* エイリアス
    └── vitest.config.mts        # jsdom、React、パス解決、coverage の設定
```

## 配置ルール

- ページと route group は `app/src/app/` に置きます。ページ固有の部品は同じ
  route 配下の `_components/` に閉じ込めます。
- ビジネス機能は `features/<feature>/` に置き、外部レスポンス型は `model/`、
  取得・変換処理は `service/`、表示は `components/` に分けます。
- 複数 feature で使う UI は `components/`、ドメイン非依存の UI は `lib/ui/`、
  ドメイン非依存の処理は `services/` または `shared/` に置きます。
- 公開してよい feature、UI、service の API は `index.ts` から export します。
- コンポーネント固有の Vanilla Extract は同じ階層の `*.css.ts` に置きます。
- テストは `src/__test__/` 内で対象コードの分類に対応させます。再利用 UI には
  `src/stories/` の Storybook story も追加・更新します。

## 必須ルール

- Server Component を既定とし、state、effect、ブラウザ API、イベント処理が必要な
  最小境界だけに `"use client"` を付けます。
- 外部データは Valibot schema で検証してから利用します。取得処理では既存の
  `@/services/fetcher-get` と `Result` / `Option` を優先します。
- オブジェクトの契約や props は可能な限り `interface` にします。union、mapped
  type、schema から導出する型には `type` を使います。
- `@/*` エイリアスを使い、近接した同一モジュール内だけ相対 import を使います。
- 環境変数ファイルを読まないでください。値へのアクセスは `shared/config` に集約します。
- 新しい抽象化を導入する前に、同じ責務を持つ既存実装を探して踏襲します。
- 変更後はリポジトリルートで `pnpm check` を実行します。

## よく使うコマンド

```bash
pnpm install:app       # app/ の依存関係をインストール
pnpm dev               # Next.js 開発サーバー
pnpm check             # format、lint、型、テストを一括検証
pnpm check:fix         # format と lint を修正してから一括検証
pnpm check:build       # 一括検証後に production build
pnpm audit:project     # 依存関係なしでプロジェクト規約を監査
pnpm test:watch        # Vitest の watch モード
pnpm storybook         # Storybook 開発サーバー
pnpm build             # production build
```

### スクリプトの使い分け

- 通常の TypeScript、React、CSS、テスト変更後は `pnpm check` を使います。
- format や lint の自動修正が必要なときは `pnpm check:fix` を使い、差分を確認します。
- route、Server/Client Component 境界、Server Action、Next.js 設定を変更したときは
  `pnpm check:build` を使います。
- `node_modules` がない状態や、ファイル移動・規約だけ確認するときは
  `pnpm audit:project` を使います。
- 特定テストだけ反復するときは次を使います。

```bash
node scripts/check-project.mjs \
    --test src/__test__/features/harry-potter/get-character.test.ts
```

- coverage が必要なときは `node scripts/check-project.mjs --coverage` を使います。
- 全オプションは `node scripts/check-project.mjs --help` で確認できます。
