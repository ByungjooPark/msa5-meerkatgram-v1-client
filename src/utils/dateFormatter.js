import dayjs from 'dayjs';

/**
 * 날짜를 `YYYY-MM-DD HH:mm` 형식으로 변환
 * @param {string | null | undefined} val 변환할 날짜
 * @returns {string} 변환한 문자열, 값이 없으면 `-`
 */
export const dateFormatToYYYYMMDDHHmm = (val) => {
  if(!val) {
    return '-';
  }

  return dayjs(val).format('YYYY-MM-DD HH:mm');
}
