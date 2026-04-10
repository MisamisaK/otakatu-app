export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50 flex flex-col items-center p-6">
      
      {/* タイトル */}
      <h1 className="text-3xl font-bold text-pink-500 mb-2">
        💖 Otakatsu Memory
      </h1>
      <p className="text-pink-400 mb-6">
        推しとの毎日を記録しよう
      </p>

      {/* メインカード */}
      <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-md mb-6">
        <p className="text-pink-500 font-semibold">💖 推し歴：120日</p>
        <p className="text-gray-600 mt-2">
          💌 今日のオタ活：ライブに行った！
        </p>
      </div>

      {/* 機能紹介 */}
      <div className="text-left mb-6">
        <h2 className="text-xl font-semibold text-pink-500 mb-2">
          💫 できること
        </h2>
        <ul className="text-gray-600 space-y-1">
          <li>・推し歴をカウント</li>
          <li>・プロフ帳を作成</li>
          <li>・オタ活日記を書く</li>
          <li>・みんなのプロフを見る</li>
        </ul>
      </div>

      {/* ボタン */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <button className="bg-pink-300 text-white rounded-full py-2 shadow">
          💖 推しを登録する
        </button>
        <button className="bg-pink-200 text-white rounded-full py-2 shadow">
          📖 プロフ帳を見る
        </button>
        <button className="bg-pink-200 text-white rounded-full py-2 shadow">
          ✍️ 日記を書く
        </button>
        <button className="bg-pink-200 text-white rounded-full py-2 shadow">
          🌍 みんなのプロフ
        </button>
      </div>

    </main>
  );
}