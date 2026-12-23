// 백엔드의 에러 코드(`CustomErrorCode`)별로 화면에 보여줄 안내 문구
//    - 에러 코드를 추가하거나 문구를 바꿀 때는 여기만 수정한다.
const ERROR_MESSAGES = {
  // 인증/인가 관련
  E01: '이메일 또는 비밀번호가 맞지 않습니다.',
  E02: '로그인이 필요합니다.',
  E03: '권한이 없습니다.',
  E04: '로그인이 필요합니다.',
  // 자원 관련
  E10: '존재하지 않거나 삭제된 정보입니다.',
  E11: '이미 사용 중인 이메일입니다.',
  E12: '이미 사용 중인 닉네임입니다.',
  // 입력 관련
  E21: '입력한 내용을 다시 확인해 주세요.',
  E23: '파일의 용량이 너무 큽니다.',
  // 파일 관련
  E31: '파일 처리에 실패했습니다. 잠시 후 다시 시도해 주세요.',
};

// 위에 없는 에러 코드(E80, E99 등)일 때의 안내 문구
const DEFAULT_MESSAGE = '일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
// 백엔드의 응답을 받지 못했을 때의 안내 문구
const NETWORK_MESSAGE = '서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.';

/**
 * 에러에서 백엔드의 에러 코드를 추출
 * @param {Error} error catch에서 받은 에러
 * @returns {string} 에러 코드, 없으면 빈 문자열
 */
export const getErrorCode = (error) => error.response?.data?.code || '';

/**
 * 에러를 화면에 보여줄 안내 문구로 변환
 * @param {Error} error catch에서 받은 에러
 * @returns {string} 안내 문구
 */
export const getErrorMessage = (error) => {
  const code = getErrorCode(error);
  if(code) {
    return ERROR_MESSAGES[code] || DEFAULT_MESSAGE;
  }

  // 에러 코드가 없는 API 에러는 백엔드에 연결하지 못한 경우
  if(error.isAxiosError) {
    return NETWORK_MESSAGE;
  }

  // API 에러가 아니면 코드의 실수이므로, 원인을 찾을 수 있게 콘솔에 출력
  //    API 에러에는 입력한 비밀번호 등이 담겨 있으므로 콘솔에 출력하지 않는다.
  console.error(error);
  return DEFAULT_MESSAGE;
}
