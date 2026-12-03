[README.md](https://github.com/user-attachments/files/35813446/README.md)
# Van Layout Studio v88 PWA

## GitHub Pages 公開
ZIPを解凍し、全ファイルをリポジトリのルートにアップロード。Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save。公開URLをHTTPSで開く。

## インストール
PC Chrome/Edge: アドレスバーのインストールアイコンまたはメニュー。Android Chrome: メニューからインストール。iPhone Safari: 共有 → ホーム画面に追加。
初回はオンラインで開き、キャッシュ登録完了後にオフライン利用可能。端末のストレージ消去等でキャッシュは消える場合があります。

## 更新
同じリポジトリに新ファイルを上書きし、sw.js の CACHE を毎回新しい値に変更すること。起動時・画面復帰時に更新確認。更新通知を押す前にレイアウトを保存してください。複数タブは閉じてから更新推奨。

## データ
既存の端末内保存キーは変更していません。同一オリジンで保存データを維持します。ローカルHTMLや別ドメインのデータは自動移行されません。JSON書き出し・読み込みでレイアウトを移行してください。独自パーツ登録や設定は別途再設定が必要な場合があります。ブラウザのサイトデータ消去で保存内容も消えます。
