// 이메일, 비밀번호, 닉네임의 규칙은 백엔드 DTO의 `@Pattern`과 같게 유지할 것
//    - 한쪽만 바꾸면 화면에서는 통과했는데 백엔드가 거부할 수 있다.

/**
 * 이메일 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const email = (val) => {
  const regex = /^(?=.{1,100}$)[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.+]{0,63}@[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.]{0,63}\.[a-zA-Z]{2,10}$/;

  // 값 존재 여부 체크
  if(!val) {
    return '이메일은 필수입니다.';
  }

  // 값의 양식이 맞는지 체크
  if(!regex.test(val)) {
    return '이메일 형식으로 입력해 주세요.';
  }

  return '';
}

/**
 * 비밀번호 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const password = (val) => {
  const regex = /^[0-9a-zA-Z!@#$%^&*()_]{8,20}$/;

  if(!val) {
    return '비밀번호는 필수입니다.';
  }

  if(!regex.test(val)) {
    return '비밀번호는 8~20자의 영문 대소문자, 숫자, 특수문자(!@#$%^&*()_)로 입력해 주세요.';
  }

  return '';
}

/**
 * 비밀번호 확인 유효성 검사
 * @param {string} password 
 * @param {string} confirmPassword 
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const confirmPassword = (password, confirmPassword) => {
  if(!confirmPassword) {
    return '비밀번호 확인은 필수입니다.';
  }

  return password === confirmPassword ? '' : '비밀번호 확인이 비밀번호와 같지 않습니다.';
}

/**
 * 닉네임 유효성 검사
 * @param {*} val 
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const nickname = (val) => {
  const regex = /^[0-9a-zA-Z가-힣_]{1,20}$/;

  if(!val) {
    return '닉네임은 필수입니다.';
  }

  if(!regex.test(val)) {
    return '닉네임은 영어 대소문자, 한글, 숫자, _, 20자 이하로 입력해 주세요.';
  }

  return '';
}

// 업로드 가능한 이미지 확장자와 최대 용량 (백엔드의 `ImageType`, `max-file-size`와 같은 값으로 유지)
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const IMAGE_MAX_SIZE = 10 * 1024 * 1024; // 10MB

/**
 * 프로필 유효성 검사
 * @param {File} val 
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const profile = (val) => {
  if(!val) {
    return '프로필은 필수입니다.';
  }

  // 파일명의 마지막 `.` 뒤의 글자를 확장자로 사용
  const extension = val.name.split('.').pop().toLowerCase();
  if(!IMAGE_EXTENSIONS.includes(extension)) {
    return '프로필은 jpg, jpeg, png, gif, webp 파일만 업로드할 수 있습니다.';
  }

  if(val.size > IMAGE_MAX_SIZE) {
    return '프로필은 10MB 이하의 파일만 업로드할 수 있습니다.';
  }

  return '';
}
