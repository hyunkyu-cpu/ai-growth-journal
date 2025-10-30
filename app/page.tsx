export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-5xl font-bold mb-6 text-gray-800">
          AI Growth Journal
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI 학습 여정을 기록하고 성장을 추적하세요
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 text-left">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            원격 접근 설정 완료!
          </h2>
          <div className="space-y-4 text-gray-600">
            <p>
              이 서버는 이제 다음 방법으로 원격 접근이 가능합니다:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>로컬 네트워크:</strong> 같은 Wi-Fi 네트워크의 다른 기기에서 접근 가능
              </li>
              <li>
                <strong>인터넷 (ngrok):</strong> 어디서든 접근 가능한 공개 URL 생성
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
