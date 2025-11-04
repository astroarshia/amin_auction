// convert western digits to persian digits
export function toPersianNumber(input){
  if(input === null || input === undefined) return '';
  const map = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return input.toString().replace(/\d/g, d => map[+d]);
}

export function formatCurrency(num){
  if(num === null || num === undefined || isNaN(num)) return '—';
  const n = Math.round(Number(num));
  const withComma = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return toPersianNumber(withComma) + ' تومان';
}
 