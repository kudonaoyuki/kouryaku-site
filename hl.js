// 本文の色分け：大事な一文に黄色いマーカー、用語は青（タップで意味）。表示メニューで「あり／用語だけ／なし」
(function(){
'use strict';
var TITLES={"第16巻 はじめに | ITのしくみ":"vol16/ch00.html","第16巻 第1章 ターミナルの基本 | ITのしくみ":"vol16/ch01.html","第16巻 第2章 Gitで記録を残す | ITのしくみ":"vol16/ch02.html","第16巻 第3章 枝分かれと、失敗の直し方 | ITのしくみ":"vol16/ch03.html","第16巻 第4章 GitHubで共有し、公開する | ITのしくみ":"vol16/ch04.html","第16巻 第5章 Linuxサーバーを立てる | ITのしくみ":"vol16/ch05.html","第16巻 第6章 ネットワーク機器の設定（VLAN） | ITのしくみ":"vol16/ch06.html","第16巻 第7章 ショートカットとターミナルの技 | ITのしくみ":"vol16/ch07.html","第1巻 はじめに この巻の使い方 | ITのしくみ":"vol1/ch00.html","第1巻 第1章 ネットワークとは何か ― 全体像 | ITのしくみ":"vol1/ch01.html","第1巻 第2章 数の準備 ― ビット・2進数・通信速度 | ITのしくみ":"vol1/ch02.html","第1巻 第3章 LANの中身 ― ケーブル・スイッチ・無線LAN | ITのしくみ":"vol1/ch03.html","第1巻 第4章 通信の「階層」 ― OSI参照モデルとTCP/IP | ITのしくみ":"vol1/ch04.html","第1巻 第5章 IPアドレス ― ネットワークの住所 | ITのしくみ":"vol1/ch05.html","第1巻 第6章 ルーターと住所の変換 ― 外へ出る道 | ITのしくみ":"vol1/ch06.html","第1巻 第7章 TCP・UDP・ポート番号 ― 届け方と部屋番号 | ITのしくみ":"vol1/ch07.html","第1巻 第8章 DHCP ― 設定を自動で配る係 | ITのしくみ":"vol1/ch08.html","第1巻 第9章 DNS ― 名前を住所に変える | ITのしくみ":"vol1/ch09.html","第1巻 第10章 Webの仕組み ― ブラウザで何が起きているか | ITのしくみ":"vol1/ch10.html","第1巻 第11章 メールの仕組み ― 先輩が聞かれた質問に答える | ITのしくみ":"vol1/ch11.html","第1巻 第12章 回線と拠点をつなぐ ― WAN・インターネット回線・VPN・モバイル | ITのしくみ":"vol1/ch12.html","第1巻 第13章 ネットワークの入口を守る ― セキュリティへの橋渡し | ITのしくみ":"vol1/ch13.html","第1巻 第14章 「ネットが見られない」を切り分ける ― 実践とネットワーク管理 | ITのしくみ":"vol1/ch14.html","第1巻 第15章 職場で確認すること ― 自分の会社のネットワーク図を描く | ITのしくみ":"vol1/ch15.html","第10巻 はじめに | ITのしくみ":"vol10/ch00.html","第10巻 第1章 AIの仕組み ― 機械学習から生成AI・AIエージェントまで | ITのしくみ":"vol10/ch01.html","第10巻 第2章 AIを仕事で使う ― できること・できないことを見分ける | ITのしくみ":"vol10/ch02.html","第10巻 第3章 情報倫理とAI倫理 ― 技術者としての責任 | ITのしくみ":"vol10/ch03.html","第10巻 第4章 AI駆動開発 ― AIと一緒にソフトウェアを作る | ITのしくみ":"vol10/ch04.html","第11巻 はじめに | ITのしくみ":"vol11/ch00.html","第11巻 第1章 デザインのアプローチ ― 使う人から考える | ITのしくみ":"vol11/ch01.html","第11巻 第2章 情報デザインとデジタルメディア ― 伝わる形にする | ITのしくみ":"vol11/ch02.html","第12巻 はじめに | ITのしくみ":"vol12/ch00.html","第12巻 第1章 AWSクラウドの価値と設計原則 | ITのしくみ":"vol12/ch01.html","第12巻 第2章 AWSクラウドへの移行 | ITのしくみ":"vol12/ch02.html","第12巻 第3章 AWSのセキュリティとアクセス管理 | ITのしくみ":"vol12/ch03.html","第12巻 第4章 AWSの使い方・世界の拠点・コンピューティング | ITのしくみ":"vol12/ch04.html","第12巻 第5章 データベース・ネットワーク・ストレージ | ITのしくみ":"vol12/ch05.html","第12巻 第6章 AI・分析とその他のサービス | ITのしくみ":"vol12/ch06.html","第12巻 第7章 料金・請求・サポート | ITのしくみ":"vol12/ch07.html","第13巻 はじめに | ITのしくみ":"vol13/ch00.html","第13巻 第1章 方針とリスクアセスメント | ITのしくみ":"vol13/ch01.html","第13巻 第2章 規程・点検・監査・コンプライアンス | ITのしくみ":"vol13/ch02.html","第13巻 第3章 人・取引先・情報の集め方と伝え方 | ITのしくみ":"vol13/ch03.html","第13巻 第4章 安全なシステムを企画・設計する | ITのしくみ":"vol13/ch04.html","第13巻 第5章 安全に作り、確かめ、運用する | ITのしくみ":"vol13/ch05.html","第13巻 第6章 暗号・マルウェア対策・データ保護・物理 | ITのしくみ":"vol13/ch06.html","第13巻 第7章 監視とログ・ネットワーク・脆弱性・アカウント | ITのしくみ":"vol13/ch07.html","第13巻 第8章 インシデント管理 | ITのしくみ":"vol13/ch08.html","第14巻 はじめに | ITのしくみ":"vol14/ch00.html","第14巻 第1章 安全なアクセスを設計する | ITのしくみ":"vol14/ch01.html","第14巻 第2章 安全なネットワークとアプリを設計する | ITのしくみ":"vol14/ch02.html","第14巻 第3章 データを守る設計 | ITのしくみ":"vol14/ch03.html","第14巻 第4章 スケールする疎結合の設計 | ITのしくみ":"vol14/ch04.html","第14巻 第5章 止まらない設計と災害対策 | ITのしくみ":"vol14/ch05.html","第14巻 第6章 ストレージとコンピューティングの性能 | ITのしくみ":"vol14/ch06.html","第14巻 第7章 データベースとネットワークの性能 | ITのしくみ":"vol14/ch07.html","第14巻 第8章 データの取り込みと変換 | ITのしくみ":"vol14/ch08.html","第14巻 第9章 コストを最適化する設計 | ITのしくみ":"vol14/ch09.html","第15巻 はじめに | ITのしくみ":"vol15/ch00.html","第15巻 第1章 システムの要件を決める | ITのしくみ":"vol15/ch01.html","第15巻 第2章 アーキテクチャを設計する | ITのしくみ":"vol15/ch02.html","第15巻 第3章 ネットワーク基盤を設計し、運用する | ITのしくみ":"vol15/ch03.html","第15巻 第4章 フィジカルコンピューティング | ITのしくみ":"vol15/ch04.html","第15巻 第5章 作って、確かめて、動かし続ける | ITのしくみ":"vol15/ch05.html","第15巻 第6章 データマネジメントの方針と体制 | ITのしくみ":"vol15/ch06.html","第15巻 第7章 データ活用を支え、組織に根づかせる | ITのしくみ":"vol15/ch07.html","第15巻 第8章 データ分析とAIの活用 | ITのしくみ":"vol15/ch08.html","第15巻 第9章 データ基盤とデータパイプライン | ITのしくみ":"vol15/ch09.html","第15巻 第10章 データ処理とアルゴリズム | ITのしくみ":"vol15/ch10.html","第15巻 第11章 ビジネスの変革とデジタル戦略 | ITのしくみ":"vol15/ch11.html","第15巻 第12章 サービスマネジメント | ITのしくみ":"vol15/ch12.html","第15巻 第13章 プロジェクトマネジメント | ITのしくみ":"vol15/ch13.html","第15巻 第14章 ガバナンス・内部統制・監査 | ITのしくみ":"vol15/ch14.html","第2巻 はじめに この巻の使い方 | ITのしくみ":"vol2/ch00.html","第2巻 第1章 コンピューターの全体像 | ITのしくみ":"vol2/ch01.html","第2巻 第2章 データの表し方 | ITのしくみ":"vol2/ch02.html","第2巻 第3章 CPU | ITのしくみ":"vol2/ch03.html","第2巻 第4章 メモリ | ITのしくみ":"vol2/ch04.html","第2巻 第5章 ストレージとファイルシステム | ITのしくみ":"vol2/ch05.html","第2巻 第6章 バスと入出力 | ITのしくみ":"vol2/ch06.html","第2巻 第7章 OSの役割 | ITのしくみ":"vol2/ch07.html","第2巻 第8章 プロセスとタスク管理 | ITのしくみ":"vol2/ch08.html","第2巻 第9章 メモリ管理と仮想記憶 | ITのしくみ":"vol2/ch09.html","第2巻 第10章 Windowsを分解する | ITのしくみ":"vol2/ch10.html","第2巻 第11章 ソフトウェアの導入と管理 | ITのしくみ":"vol2/ch11.html","第2巻 第12章 ターミナルとコマンド入門 | ITのしくみ":"vol2/ch12.html","第2巻 第13章 システム構成と信頼性・仮想化 | ITのしくみ":"vol2/ch13.html","第2巻 第14章 PCのスペック表を読む | ITのしくみ":"vol2/ch14.html","第2巻 第15章 「PCが重い・動かない」を切り分ける | ITのしくみ":"vol2/ch15.html","第2巻 第16章 職場で確認すること | ITのしくみ":"vol2/ch16.html","第3巻 はじめに この巻の使い方 | ITのしくみ":"vol3/ch00.html","第3巻 第1章 情報セキュリティとは | ITのしくみ":"vol3/ch01.html","第3巻 第2章 攻撃する側を知る | ITのしくみ":"vol3/ch02.html","第3巻 第3章 マルウェア | ITのしくみ":"vol3/ch03.html","第3巻 第4章 人をだます攻撃 | ITのしくみ":"vol3/ch04.html","第3巻 第5章 パスワードと認証を狙う攻撃 | ITのしくみ":"vol3/ch05.html","第3巻 第6章 Webアプリを狙う攻撃 | ITのしくみ":"vol3/ch06.html","第3巻 第7章 ネットワークとサービスを狙う攻撃 | ITのしくみ":"vol3/ch07.html","第3巻 第8章 暗号の仕組み | ITのしくみ":"vol3/ch08.html","第3巻 第9章 デジタル署名と証明書 | ITのしくみ":"vol3/ch09.html","第3巻 第10章 認証の仕組み | ITのしくみ":"vol3/ch10.html","第3巻 第11章 ネットワークの守り | ITのしくみ":"vol3/ch11.html","第3巻 第12章 端末とデータの守り | ITのしくみ":"vol3/ch12.html","第3巻 第13章 組織の守り | ITのしくみ":"vol3/ch13.html","第3巻 第14章 安全なシステムを作る | ITのしくみ":"vol3/ch14.html","第3巻 第15章 法律とルール | ITのしくみ":"vol3/ch15.html","第3巻 第16章 コールセンターのセキュリティ | ITのしくみ":"vol3/ch16.html","第3巻 第17章 アカウントと権限の管理 | ITのしくみ":"vol3/ch17.html","第3巻 第18章 「ウイルスかも？」と言われたら | ITのしくみ":"vol3/ch18.html","第3巻 第19章 職場で確認すること | ITのしくみ":"vol3/ch19.html","第4巻 はじめに　この巻の使い方 | ITのしくみ":"vol4/ch00.html","第4巻 第1章　プログラムとは何か | ITのしくみ":"vol4/ch01.html","第4巻 第2章　変数とデータ型 | ITのしくみ":"vol4/ch02.html","第4巻 第3章　演算と式 | ITのしくみ":"vol4/ch03.html","第4巻 第4章　選択と繰返し | ITのしくみ":"vol4/ch04.html","第4巻 第5章　関数 | ITのしくみ":"vol4/ch05.html","第4巻 第6章　擬似言語とトレース | ITのしくみ":"vol4/ch06.html","第4巻 第7章　配列と文字列 | ITのしくみ":"vol4/ch07.html","第4巻 第8章　データ構造（1） | ITのしくみ":"vol4/ch08.html","第4巻 第9章　データ構造（2） | ITのしくみ":"vol4/ch09.html","第4巻 第10章　再帰と分割統治 | ITのしくみ":"vol4/ch10.html","第4巻 第11章　整列と探索 | ITのしくみ":"vol4/ch11.html","第4巻 第12章　計算量 | ITのしくみ":"vol4/ch12.html","第4巻 第13章　グラフとアルゴリズム | ITのしくみ":"vol4/ch13.html","第4巻 第14章　論理と言語の数学 | ITのしくみ":"vol4/ch14.html","第4巻 第15章　プログラムで計算する | ITのしくみ":"vol4/ch15.html","第4巻 第16章　オブジェクト指向とプログラミングパラダイム | ITのしくみ":"vol4/ch16.html","第4巻 第17章　読みやすく、直しやすいコード | ITのしくみ":"vol4/ch17.html","第4巻 第18章　データの書き方とプログラム言語の地図 | ITのしくみ":"vol4/ch18.html","第4巻 第19章　社内CRMのコードを読む入口 | ITのしくみ":"vol4/ch19.html","第4巻 補章 数理・データサイエンス・AIを題材にしたプログラム | ITのしくみ":"vol4/ch19a.html","第4巻 第20章　職場で確認すること | ITのしくみ":"vol4/ch20.html","第4巻 解答・解説編 | ITのしくみ":"vol4/ch21.html","第5巻 はじめに この巻の使い方 | ITのしくみ":"vol5/ch00.html","第5巻 第1章 データベースとは何か | ITのしくみ":"vol5/ch01.html","第5巻 第2章 データモデル | ITのしくみ":"vol5/ch02.html","第5巻 第3章 表の基本 | ITのしくみ":"vol5/ch03.html","第5巻 第4章 データベース設計 | ITのしくみ":"vol5/ch04.html","第5巻 第5章 正規化 | ITのしくみ":"vol5/ch05.html","第5巻 第6章 表を計算する | ITのしくみ":"vol5/ch06.html","第5巻 第7章 SQL（1）取り出す | ITのしくみ":"vol5/ch07.html","第5巻 第8章 SQL（2）まとめる | ITのしくみ":"vol5/ch08.html","第5巻 第9章 SQL（3）つなぐ | ITのしくみ":"vol5/ch09.html","第5巻 第10章 SQL（4）変える | ITのしくみ":"vol5/ch10.html","第5巻 第11章 表を作る・守る | ITのしくみ":"vol5/ch11.html","第5巻 第12章 誰が何をできるか | ITのしくみ":"vol5/ch12.html","第5巻 第13章 プログラムからSQLを使う | ITのしくみ":"vol5/ch13.html","第5巻 第14章 トランザクション | ITのしくみ":"vol5/ch14.html","第5巻 第15章 同時実行制御 | ITのしくみ":"vol5/ch15.html","第5巻 第16章 速く探す | ITのしくみ":"vol5/ch16.html","第5巻 第17章 壊れても戻す | ITのしくみ":"vol5/ch17.html","第5巻 第18章 大きなデータを扱う | ITのしくみ":"vol5/ch18.html","第5巻 第19章 データを活かす入口 | ITのしくみ":"vol5/ch19.html","第5巻 第20章 社内CRMのデータを読む入口 | ITのしくみ":"vol5/ch20.html","第5巻 第21章 職場で確認すること | ITのしくみ":"vol5/ch21.html","第5巻 巻末 解答・解説編 | ITのしくみ":"vol5/ch22.html","第6巻 はじめに この巻の使い方 | ITのしくみ":"vol6/ch00.html","第6巻 序章 この巻の地図 | ITのしくみ":"vol6/ch00b.html","第6巻 第1章 サーバーとクライアント ― 頼む側と応える側 | ITのしくみ":"vol6/ch01.html","第6巻 第2章 サーバーの体と置き場所 ― ハードウェアとデータセンター | ITのしくみ":"vol6/ch02.html","第6巻 第3章 サーバーの役割いろいろ ― Web・メール・ファイル・DNS | ITのしくみ":"vol6/ch03.html","第6巻 第4章 Linuxとは何か ― UNIX・カーネル・ディストリビューション | ITのしくみ":"vol6/ch04.html","第6巻 第5章 ファイルとディレクトリ ― Linuxの「地図」 | ITのしくみ":"vol6/ch05.html","第6巻 第6章 ユーザーと権限 ― 誰が何をしてよいか | ITのしくみ":"vol6/ch06.html","第6巻 第7章 シェルとコマンド ― 黒い画面の正体 | ITのしくみ":"vol6/ch07.html","第6巻 第8章 プロセスとサービス ― 動き続けるプログラム | ITのしくみ":"vol6/ch08.html","第6巻 第9章 ソフトの入れ方と更新 ― ダウンロード・インストール・パッケージ | ITのしくみ":"vol6/ch09.html","第6巻 第10章 仮想化 ― 1台を何台にも見せる | ITのしくみ":"vol6/ch10.html","第6巻 第11章 コンテナ ― アプリを箱に詰めて運ぶ | ITのしくみ":"vol6/ch11.html","第6巻 第12章 クラウドとは何か ― IaaS・PaaS・SaaS | ITのしくみ":"vol6/ch12.html","第6巻 第13章 クラウドの中身と会社での使われ方 | ITのしくみ":"vol6/ch13.html","第6巻 第14章 安全につなぐ ― リモート接続と守り方 | ITのしくみ":"vol6/ch14.html","第6巻 第15章 止めない・見張る ― 冗長化と監視 | ITのしくみ":"vol6/ch15.html","第6巻 終章 職場で確認するチェックリスト | ITのしくみ":"vol6/ch16.html","第7巻 はじめに・序章 | ITのしくみ":"vol7/ch00.html","第7巻 第1章 システムの一生 | ITのしくみ":"vol7/ch01.html","第7巻 第2章 開発の進め方 | ITのしくみ":"vol7/ch02.html","第7巻 第3章 要件定義 | ITのしくみ":"vol7/ch03.html","第7巻 第4章 業務とデータを図にする | ITのしくみ":"vol7/ch04.html","第7巻 第5章 設計 | ITのしくみ":"vol7/ch05.html","第7巻 第6章 部品の分け方 | ITのしくみ":"vol7/ch06.html","第7巻 第7章 実装とレビュー | ITのしくみ":"vol7/ch07.html","第7巻 第8章 テスト① | ITのしくみ":"vol7/ch08.html","第7巻 第9章 テスト② | ITのしくみ":"vol7/ch09.html","第7巻 第10章 導入と移行 | ITのしくみ":"vol7/ch10.html","第7巻 第11章 開発の道具と環境 | ITのしくみ":"vol7/ch11.html","第7巻 第12章 Webアプリケーションの作り方 | ITのしくみ":"vol7/ch12.html","第7巻 第13章 運用 | ITのしくみ":"vol7/ch13.html","第7巻 第14章 サービスマネジメント① | ITのしくみ":"vol7/ch14.html","第7巻 第15章 サービスマネジメント② | ITのしくみ":"vol7/ch15.html","第7巻 第16章 止まらない仕組み | ITのしくみ":"vol7/ch16.html","第7巻 第17章 保守と廃棄 | ITのしくみ":"vol7/ch17.html","第7巻 第18章 プロジェクトとは何か | ITのしくみ":"vol7/ch18.html","第7巻 第19章 計画と見積り | ITのしくみ":"vol7/ch19.html","第7巻 第20章 進み具合とリスクを管理する | ITのしくみ":"vol7/ch20.html","第7巻 第21章 ベンダーとのやりとり | ITのしくみ":"vol7/ch21.html","第7巻 終章 職場で確認するチェックリスト | ITのしくみ":"vol7/ch22.html","第8巻 はじめに | ITのしくみ":"vol8/ch00.html","第8巻 序章 この巻の地図 | ITのしくみ":"vol8/ch00a.html","第8巻 第1章 企業と組織 ― 会社の形と、社会への責任 | ITのしくみ":"vol8/ch01.html","第8巻 第2章 経営戦略 ― 会社の進む道を決める道具 | ITのしくみ":"vol8/ch02.html","第8巻 第3章 マーケティング ― 売れるしくみを考える | ITのしくみ":"vol8/ch03.html","第8巻 第4章 技術戦略 ― 新しい技術をどう取り入れるか | ITのしくみ":"vol8/ch04.html","第8巻 第5章 会計・財務 ― 会社のお金を数字で読む | ITのしくみ":"vol8/ch05.html","第8巻 第6章 業務分析の道具 ― 図と数字で仕事を見える化する | ITのしくみ":"vol8/ch06.html","第8巻 第7章 情報システム戦略 ― 会社全体でITをどう使うか | ITのしくみ":"vol8/ch07.html","第8巻 第8章 システム企画 ― 投資の効果と要件を決める | ITのしくみ":"vol8/ch08.html","第8巻 第9章 クラウドとサービス ― 借りて使うITと、その約束 | ITのしくみ":"vol8/ch09.html","第8巻 第10章 DXとe-ビジネス ― デジタルで仕事と商売を変える | ITのしくみ":"vol8/ch10.html","第8巻 第11章 知的財産権 ― 著作権・特許・ライセンス | ITのしくみ":"vol8/ch11.html","第8巻 第12章 セキュリティの法律 ― 不正アクセス禁止法と個人情報保護法 | ITのしくみ":"vol8/ch12.html","第8巻 第13章 働き方と取引の法律 ― 労働・派遣・下請け | ITのしくみ":"vol8/ch13.html","第8巻 第14章 標準化 ― JIS・ISO・ISMS | ITのしくみ":"vol8/ch14.html","第8巻 第15章 調達の流れ ― 情報をもらい、提案を比べ、受け取る | ITのしくみ":"vol8/ch15.html","第8巻 第16章 契約の種類 ― 請負・準委任・NDA | ITのしくみ":"vol8/ch16.html","第8巻 第17章 IT資産とライセンス管理 ― 台帳・棚卸し・違反を防ぐ | ITのしくみ":"vol8/ch17.html","第8巻 第18章 予算とコスト管理 ― 予算を作り、実績と比べる | ITのしくみ":"vol8/ch18.html","第8巻 第19章 ベンダーコントロール ― 外の会社に頼み、進み具合を見る | ITのしくみ":"vol8/ch19.html","第8巻 第20章 総まとめ ― 過去問の解き方と頻出ポイント | ITのしくみ":"vol8/ch20.html","第8巻 補章1 ガバナンスと監査 ― 会社を正しく動かし、確かめる | ITのしくみ":"vol8/ch20a.html","第8巻 補章2 デジタルサービスとデジタルツール ― 仕事を支える道具 | ITのしくみ":"vol8/ch20b.html","第8巻 終章 | ITのしくみ":"vol8/ch21.html","第9巻 はじめに | ITのしくみ":"vol9/ch00.html","第9巻 第1章 データマネジメント ― データを会社の資産として扱う | ITのしくみ":"vol9/ch01.html","第9巻 第2章 データ基盤とデータの下ごしらえ ― ためる・集める・整える | ITのしくみ":"vol9/ch02.html","第9巻 第3章 分析の手法と統計 ― 確率・分布・回帰・検定 | ITのしくみ":"vol9/ch03.html","第9巻 第4章 見せる・予測する・計画する ― 可視化と業務分析 | ITのしくみ":"vol9/ch04.html"};
var main=document.querySelector('main'); if(!main) return;
var m=location.pathname.match(/(vol\d+)\/([^\/]+\.html)$/), key=m?m[1]+'/'+m[2]:TITLES[(document.title||'').trim()];
if(!key) return;
var vol=key.split('/')[0], file=key.split('/')[1];
var MODES=['on','term','off'], LABEL={on:'色分け：あり',term:'色分け：用語だけ',off:'色分け：なし'};
var mode='on'; try{ mode=localStorage.getItem('kb-hl')||'on'; }catch(e){}
if(MODES.indexOf(mode)<0) mode='on';
var body=document.body;
function applyMode(){ body.classList.toggle('hl-term',mode==='term'); body.classList.toggle('hl-off',mode==='off'); if(btn){ btn.textContent=LABEL[mode]; btn.setAttribute('aria-label',LABEL[mode]+'（押すと切り替え）'); } }
var hdr=document.querySelector('header.top'), btn=null;
if(hdr){ btn=document.createElement('button'); btn.type='button'; btn.id='tghl'; btn.title='本文の色分けを切り替える';
  var res=document.getElementById('res'), tgm=document.getElementById('tgmenu'); hdr.insertBefore(btn,tgm||res||null);
  btn.addEventListener('click',function(e){ e.stopPropagation(); mode=MODES[(MODES.indexOf(mode)+1)%3]; try{ localStorage.setItem('kb-hl',mode); }catch(err){} applyMode(); closePop(); }); }
applyMode();

var EX='.point,.tc,figure,.qz,.q,.ans-item,.ans,table,.tool,.anim,.codeblock,.codecap,.pager,nav,header,.warn,.tip,.memo,.box,.infocol,.stagehead,.lab,pre,h1,h2,h3,h4';
function blocks(){
  var out=[], sec=0;
  main.querySelectorAll('h2,p,li').forEach(function(e){
    if(e.tagName==='H2'){ if(!e.closest('.qz,.ans,.box,.tc')) sec++; return; }
    if(e.closest(EX)) return; if(e.tagName==='LI' && e.querySelector('p')) return; if(e.tagName==='P' && e.closest('li')) return;
    if(e.textContent.trim().length<8) return; if(/^STAGE\s*\d/.test(e.textContent.trim())) return;
    out.push({el:e,sec:sec});
  });
  return out;
}
// 段落の中の、start〜end文字目を cls で包む（太字やリンクをまたいでもよい）
function wrap(el,start,end,cls,attrs,skipSel){
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), n, pos=0, parts=[];
  while((n=w.nextNode())){ var len=n.nodeValue.length, a=Math.max(start,pos), b=Math.min(end,pos+len);
    if(a<b) parts.push([n,a-pos,b-pos]); pos+=len; if(pos>=end) break; }
  if(skipSel && parts.some(function(p){ return p[0].parentNode.closest(skipSel); })) return false;
  parts.forEach(function(p){ var node=p[0];
    if(p[2]<node.nodeValue.length) node.splitText(p[2]);
    if(p[1]>0) node=node.splitText(p[1]);
    var s=document.createElement('span'); s.className=cls; if(attrs) for(var k in attrs) s.setAttribute(k,attrs[k]);
    node.parentNode.insertBefore(s,node); s.appendChild(node); });
  return parts.length>0;
}
// 言葉の途中なら色を付けない（例：「ドメイン名」の中の「ドメイン」）
function cls(c){ if(!c) return ''; if(/[\u30a1-\u30fa\u30fc]/.test(c)) return 'k'; if(/[\u4e00-\u9fff\u3005]/.test(c)) return 'h'; return ''; }
function joined(t,st,term){ var a=cls(t.charAt(st-1)), b=cls(t.charAt(st+term.length)), f=cls(term.charAt(0)), l=cls(term.charAt(term.length-1));
  return (b && (b===l || (l==='k' && b==='h'))) || (a && a===f); }
function esc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function apply(d){
  if(!d) return; var bs=blocks();
  (d.m||[]).forEach(function(s){
    for(var i=0;i<bs.length;i++){ var t=bs[i].el.textContent, k=t.indexOf(s); if(k>=0){ wrap(bs[i].el,k,k+s.length,'hl-m'); return; } }
  });
  var K=d.k||{}, D=d.d||{};
  Object.keys(K).forEach(function(sec){
    sec=+sec; var mine=bs.filter(function(b){ return b.sec===sec; });
    K[sec].forEach(function(term){
      var re=/^[\x00-\x7f]+$/.test(term)? new RegExp('(^|[^A-Za-z0-9])('+esc(term)+')(?![A-Za-z0-9])','g') : new RegExp('()('+esc(term)+')','g');
      for(var i=0;i<mine.length;i++){ var t=mine[i].el.textContent, mm; re.lastIndex=0;
        while((mm=re.exec(t))){ var st=mm.index+mm[1].length;
          if(joined(t,st,term)) continue;
          var attrs=D[term]?{'data-d':D[term],'tabindex':'0','role':'button'}:null;
          if(wrap(mine[i].el,st,st+term.length,'hl-k',attrs,'a,code,kbd,.hl-k,button')) return; }
      }
    });
  });
}
// 本文の太字をそろえる：用語の太字は青（用語と同じ色）、見出し代わりの太字や強調の文は黒のまま
var PUNC=/[、。，．「」『』！？!?：:→⇒＝=÷＋…▶■▲●◆★※]/;
function hira(t){ return (t.match(/[\u3041-\u309f]/g)||[]).length; }
function isTerm(t,dict){
  if(!t || t.length>20 || /^[\d０-９]/.test(t) || PUNC.test(t) || /^(SKILL|STEP|STAGE|Step|Q)\s*\d/.test(t) || /[\u3041-\u309f]$/.test(t)) return false;
  return !!dict[t] || (hira(t)<=1 && /[^\s\d]/.test(t));
}
function blockOf(e){ return e.closest('p,li,dd,dt'); }
function atStart(e,bk){ var r=document.createRange(); r.setStart(bk,0); r.setEndBefore(e); return r.toString().trim()===''; }
function nextCh(e){ var r=document.createRange(); r.setStartAfter(e); r.setEnd(blockOf(e)||e.parentNode, (blockOf(e)||e.parentNode).childNodes.length); return r.toString().charAt(0); }
function isLabel(e){ var bk=blockOf(e); if(!bk||!atStart(e,bk)) return false; var c=nextCh(e), t=e.textContent.trim(); return c==='：'||c===':'||/[：:]$/.test(t); }
function unwrapK(e){ e.querySelectorAll('.hl-k').forEach(function(k){ var f=document.createDocumentFragment(); while(k.firstChild) f.appendChild(k.firstChild); k.parentNode.replaceChild(f,k); }); e.normalize(); }
function boldTerms(d){
  var dict={}, D=d.d||{}, K=d.k||{};
  Object.keys(K).forEach(function(s){ K[s].forEach(function(t){ dict[t]=1; }); }); Object.keys(D).forEach(function(t){ dict[t]=1; });
  var list=[].filter.call(main.querySelectorAll('strong,b'),function(e){ return !e.closest(EX) && !e.closest('a,code,kbd,button,.hl-pop') && !e.closest('.hl-k') && blockOf(e); });
  // 箇条書きの見出し（「〇〇：」）は、同じリストの見出しが全部用語のときだけ青にする
  var groupOK=new Map();
  list.forEach(function(e){ if(!isLabel(e)) return; var li=blockOf(e), ul=li.tagName==='LI'?li.parentNode:li; var t=e.textContent.trim().replace(/[：:]$/,'');
    var ok=isTerm(t,dict); groupOK.set(ul,(groupOK.has(ul)?groupOK.get(ul):true)&&ok); });
  list.forEach(function(e){
    var t=e.textContent.trim(), bk=blockOf(e), label=isLabel(e), term;
    if(label){ var li=bk, ul=li.tagName==='LI'?li.parentNode:li; term=groupOK.get(ul); }
    else term=isTerm(t,dict) && !(atStart(e,bk) && /^[\s\u3000]?$/.test(nextCh(e)));
    if(term){
      var inner=e.querySelector('.hl-k[data-d]'), key=t.replace(/[：:]$/,'');
      var dd=D[key]||(inner&&inner.textContent===key?inner.getAttribute('data-d'):null);
      unwrapK(e); e.classList.add('hl-k','hl-kb');
      if(dd){ e.setAttribute('data-d',dd); e.setAttribute('tabindex','0'); e.setAttribute('role','button'); }
    } else if(label || atStart(e,bk) || t.length<=20) unwrapK(e);
  });
}
// 用語の意味の吹き出し
var pop=null;
function closePop(){ if(pop){ pop.remove(); pop=null; } }
function openPop(k){
  closePop(); pop=document.createElement('div'); pop.className='hl-pop'; pop.setAttribute('role','note');
  var b=document.createElement('b'); b.textContent=k.textContent; var p=document.createElement('span'); p.textContent=k.getAttribute('data-d');
  pop.appendChild(b); pop.appendChild(p); document.body.appendChild(pop);
  var r=k.getBoundingClientRect(), pw=pop.offsetWidth, x=Math.min(Math.max(8,r.left+window.scrollX+r.width/2-pw/2), window.scrollX+document.documentElement.clientWidth-pw-8);
  pop.style.left=x+'px'; pop.style.top=(r.bottom+window.scrollY+6)+'px';
}
document.addEventListener('click',function(e){
  var k=e.target.closest&&e.target.closest('.hl-k[data-d]');
  if(k && !body.classList.contains('hl-off')){ if(pop && pop.__k===k){ closePop(); return; } openPop(k); pop.__k=k; return; }
  if(!(e.target.closest&&e.target.closest('.hl-pop'))) closePop();
});
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closePop(); if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('hl-k')&&e.target.hasAttribute('data-d')){ e.preventDefault(); e.target.click(); } });
window.addEventListener('resize',closePop);

function go(){ try{ var d=window.HL&&window.HL[vol]&&window.HL[vol][file]; apply(d); if(d) boldTerms(d); }catch(err){ if(window.console) console.error(err); } }
if(window.HL&&window.HL[vol]) go();
else { var s=document.createElement('script'); s.src=(typeof ROOT==='string'?ROOT:'')+'hl/'+vol+'.js'; s.onload=go; document.head.appendChild(s); }
})();
