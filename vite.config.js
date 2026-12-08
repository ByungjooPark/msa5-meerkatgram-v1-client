import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,       // 개발용 내장서버 포트 고정
    strictPort: true, // 포트가 이미 사용 중이면 다른 포트로 실행하지 않고, 오류를 발생시크는 옵션
    proxy: {
      // **Proxy를 설정할 경우, axios 처리에서 Backend의 Origin을 명확하게 설정하면 안된다.**
      // **(Proxy가 동작하려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 요청을 가로채서 동작)**
      // URL의 Path 부분이 `/api`로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청을 보내겠다.
      '/api': {
        target: 'http://localhost:8080', // Request를 보낼 대상 서버 Origin
        changeOrigin: true, // Request Header Host 속성의 값을 `target`으로 변경
        secure: false, // SSL 인증서 검증 무시
      }
    }
  }
})
