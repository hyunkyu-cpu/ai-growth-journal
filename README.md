# AI Growth Journal

AI 학습 여정을 기록하고 성장을 추적하는 웹 애플리케이션입니다.

## 🚀 원격 접근 설정

이 프로젝트는 로컬 개발 서버를 다른 장소에서도 접근할 수 있도록 설정되어 있습니다.

### 방법 1: 로컬 네트워크 접근 (같은 Wi-Fi)

개발 서버가 `0.0.0.0:3000`에 바인딩되어 있어 같은 네트워크의 다른 기기에서 접근할 수 있습니다.

1. 개발 서버 실행:
```bash
npm run dev
```

2. 컴퓨터의 로컬 IP 주소 확인:
```bash
# Linux/Mac
ip addr show | grep "inet " | grep -v 127.0.0.1
# 또는
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

3. 다른 기기에서 접근:
   - 예: `http://192.168.1.100:3000` (실제 IP 주소로 대체)
   - 스마트폰, 태블릿 등에서 같은 Wi-Fi에 연결 후 접근 가능

### 방법 2: 인터넷을 통한 원격 접근 (ngrok)

어디서든 접근할 수 있는 공개 URL을 생성하려면 ngrok을 사용하세요.

1. ngrok 설치:
   - [https://ngrok.com/download](https://ngrok.com/download)에서 다운로드
   - 또는 패키지 매니저 사용:
     ```bash
     # Mac (Homebrew)
     brew install ngrok/ngrok/ngrok

     # Linux (Snap)
     snap install ngrok

     # Windows (Chocolatey)
     choco install ngrok
     ```

2. ngrok 계정 생성 및 인증:
   ```bash
   ngrok config add-authtoken YOUR_AUTH_TOKEN
   ```

3. 개발 서버 실행 (터미널 1):
   ```bash
   npm run dev
   ```

4. ngrok 터널 생성 (터미널 2):
   ```bash
   ngrok http 3000
   ```

5. ngrok이 제공하는 공개 URL 사용:
   - 예: `https://abcd1234.ngrok.io`
   - 이 URL을 통해 어디서든 접근 가능

### 방법 3: 클라우드 배포 (영구적 접근)

프로덕션 배포를 위해서는 다음 서비스를 고려하세요:
- **Vercel** (추천): `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **AWS**, **Google Cloud**, **Azure** 등

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (원격 접근 가능)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 🛠️ 기술 스택

- **Next.js 16** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링

## 📝 환경 변수

필요한 경우 `.env.local` 파일을 생성하여 환경 변수를 설정하세요:

```env
# 예시
NEXT_PUBLIC_API_URL=your_api_url
```

## 🔒 보안 주의사항

- **개발 환경**: ngrok은 개발 및 테스트 목적으로만 사용하세요
- **프로덕션**: 실제 운영 환경에서는 적절한 인증 및 보안 설정이 필요합니다
- **방화벽**: 로컬 네트워크 접근 시 방화벽 설정을 확인하세요

## 📱 접근 확인

서버가 제대로 실행되면 다음 주소로 접근할 수 있습니다:
- 로컬: http://localhost:3000
- 로컬 네트워크: http://YOUR_LOCAL_IP:3000
- ngrok: https://YOUR_NGROK_URL

## 💡 팁

1. **포트 변경**: 다른 포트를 사용하려면 `package.json`의 `-p 3000` 부분을 수정하세요
2. **HTTPS**: ngrok은 자동으로 HTTPS를 제공합니다
3. **영구 URL**: ngrok 유료 플랜에서 사용자 정의 도메인을 사용할 수 있습니다

## 🐛 문제 해결

### 포트가 이미 사용 중인 경우
```bash
# 프로세스 찾기
lsof -i :3000

# 프로세스 종료
kill -9 PID
```

### 방화벽 문제 (로컬 네트워크)
- Windows: Windows Defender 방화벽에서 포트 3000 허용
- Mac: 시스템 환경설정 > 보안 및 개인 정보 보호 > 방화벽
- Linux: `ufw allow 3000/tcp`

## 📄 라이선스

ISC
