<<<<<<< Updated upstream
(function(root){
'use strict';
const defaults=typeof module!=='undefined'?require('./offers-defaults.json'):root.NAVI_OFFERS_DEFAULTS;
const ids=['insight','booksalon','lifechanger'];
const names={insight:'무의식 인사이트 코칭',booksalon:'책추남 북살롱',lifechanger:'라이프 체인저 코칭'};
const statuses=['모집 중','다음 시즌 안내','상담 후 배정','모집 예정','마감','운영 중'];
const clone=x=>JSON.parse(JSON.stringify(x));
function text(s,max,label){if(typeof s!=='string'||!s.trim()||s.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/.test(s))throw new Error(label+' 내용을 확인하세요. HTML 대신 일반 문장을 입력하세요.');return s.trim();}
function validate(raw){
 if(!raw||raw.schemaVersion!==1||raw.kind!=='navischool-offers')throw new Error('지원하지 않는 상품 파일입니다.');
 if(!Array.isArray(raw.programs)||raw.programs.length!==3)throw new Error('세 프로그램이 모두 필요합니다.');
 const out={schemaVersion:1,kind:'navischool-offers',termsNote:text(raw.termsNote,600,'세금·환불 안내'),programs:[]};
 ids.forEach((id,i)=>{
  const p=raw.programs[i];if(!p||p.id!==id)throw new Error('상품 ID와 순서는 변경할 수 없습니다.');
  if(p.priceKRW!==null&&(!Number.isSafeInteger(p.priceKRW)||p.priceKRW<0||p.priceKRW>100000000))throw new Error('가격은 0~100,000,000원의 정수 또는 미정이어야 합니다.');
  if(!statuses.includes(p.status))throw new Error('모집 상태를 확인하세요.');
  const row={id,priceKRW:p.priceKRW,status:p.status};
  for(const [key,max,label] of [['question',120,'홈 비교 질문'],['experience',300,'경험 설명'],['duration',200,'구성·기간'],['schedule',500,'일정·진행 안내'],['action',64,'비교 영역 버튼']])row[key]=text(p[key],max,label);
  out.programs.push(row);
 });return out;
}
function parse(s){if(typeof s!=='string'||new TextEncoder().encode(s).length>65536)throw new Error('64KB 이하 JSON을 사용하세요.');return validate(JSON.parse(s));}
function price(value){return value===null?'시즌·과정별 안내 예정':value.toLocaleString('ko-KR')+'원';}
function fields(data){const map={termsNote:data.termsNote};for(const p of data.programs){for(const k of ['question','experience','duration','schedule','status','action'])map[p.id+'.'+k]=p[k];map[p.id+'.priceText']=price(p.priceKRW);}return map;}
const api={defaults,ids,names,statuses,clone,validate,parse,price,fields};if(typeof module!=='undefined')module.exports=api;else root.NaviOffers=api;
})(typeof window!=='undefined'?window:globalThis);
=======
<<<<<<< HEAD
(function(root){
'use strict';
const defaults=typeof module!=='undefined'?require('./offers-defaults.json'):root.NAVI_OFFERS_DEFAULTS;
const ids=['insight','booksalon','lifechanger'];
const names={insight:'무의식 인사이트 코칭',booksalon:'책추남 북살롱',lifechanger:'라이프 체인저 코칭'};
const statuses=['모집 중','다음 시즌 안내','상담 후 배정','모집 예정','마감','운영 중'];
const clone=x=>JSON.parse(JSON.stringify(x));
function text(s,max,label){if(typeof s!=='string'||!s.trim()||s.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/.test(s))throw new Error(label+' 내용을 확인하세요. HTML 대신 일반 문장을 입력하세요.');return s.trim();}
function validate(raw){
 if(!raw||raw.schemaVersion!==1||raw.kind!=='navischool-offers')throw new Error('지원하지 않는 상품 파일입니다.');
 if(!Array.isArray(raw.programs)||raw.programs.length!==3)throw new Error('세 프로그램이 모두 필요합니다.');
 const out={schemaVersion:1,kind:'navischool-offers',termsNote:text(raw.termsNote,600,'세금·환불 안내'),programs:[]};
 ids.forEach((id,i)=>{
  const p=raw.programs[i];if(!p||p.id!==id)throw new Error('상품 ID와 순서는 변경할 수 없습니다.');
  if(p.priceKRW!==null&&(!Number.isSafeInteger(p.priceKRW)||p.priceKRW<0||p.priceKRW>100000000))throw new Error('가격은 0~100,000,000원의 정수 또는 미정이어야 합니다.');
  if(!statuses.includes(p.status))throw new Error('모집 상태를 확인하세요.');
  const row={id,priceKRW:p.priceKRW,status:p.status};
  for(const [key,max,label] of [['question',120,'홈 비교 질문'],['experience',300,'경험 설명'],['duration',200,'구성·기간'],['schedule',500,'일정·진행 안내'],['action',64,'비교 영역 버튼']])row[key]=text(p[key],max,label);
  out.programs.push(row);
 });return out;
}
function parse(s){if(typeof s!=='string'||new TextEncoder().encode(s).length>65536)throw new Error('64KB 이하 JSON을 사용하세요.');return validate(JSON.parse(s));}
function price(value){return value===null?'시즌·과정별 안내 예정':value.toLocaleString('ko-KR')+'원';}
function fields(data){const map={termsNote:data.termsNote};for(const p of data.programs){for(const k of ['question','experience','duration','schedule','status','action'])map[p.id+'.'+k]=p[k];map[p.id+'.priceText']=price(p.priceKRW);}return map;}
const api={defaults,ids,names,statuses,clone,validate,parse,price,fields};if(typeof module!=='undefined')module.exports=api;else root.NaviOffers=api;
})(typeof window!=='undefined'?window:globalThis);
=======
(function(root){
'use strict';
const defaults=typeof module!=='undefined'?require('./offers-defaults.json'):root.NAVI_OFFERS_DEFAULTS;
const ids=['insight','booksalon','lifechanger'];
const names={insight:'무의식 인사이트 코칭',booksalon:'책추남 북살롱',lifechanger:'라이프 체인저 코칭'};
const statuses=['모집 중','다음 시즌 안내','상담 후 배정','모집 예정','마감','운영 중'];
const clone=x=>JSON.parse(JSON.stringify(x));
function text(s,max,label){if(typeof s!=='string'||!s.trim()||s.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/.test(s))throw new Error(label+' 내용을 확인하세요. HTML 대신 일반 문장을 입력하세요.');return s.trim();}
function validate(raw){
 if(!raw||raw.schemaVersion!==1||raw.kind!=='navischool-offers')throw new Error('지원하지 않는 상품 파일입니다.');
 if(!Array.isArray(raw.programs)||raw.programs.length!==3)throw new Error('세 프로그램이 모두 필요합니다.');
 const out={schemaVersion:1,kind:'navischool-offers',termsNote:text(raw.termsNote,600,'세금·환불 안내'),programs:[]};
 ids.forEach((id,i)=>{
  const p=raw.programs[i];if(!p||p.id!==id)throw new Error('상품 ID와 순서는 변경할 수 없습니다.');
  if(p.priceKRW!==null&&(!Number.isSafeInteger(p.priceKRW)||p.priceKRW<0||p.priceKRW>100000000))throw new Error('가격은 0~100,000,000원의 정수 또는 미정이어야 합니다.');
  if(!statuses.includes(p.status))throw new Error('모집 상태를 확인하세요.');
  const row={id,priceKRW:p.priceKRW,status:p.status};
  for(const [key,max,label] of [['question',120,'홈 비교 질문'],['experience',300,'경험 설명'],['duration',200,'구성·기간'],['schedule',500,'일정·진행 안내'],['action',64,'비교 영역 버튼']])row[key]=text(p[key],max,label);
  out.programs.push(row);
 });return out;
}
function parse(s){if(typeof s!=='string'||new TextEncoder().encode(s).length>65536)throw new Error('64KB 이하 JSON을 사용하세요.');return validate(JSON.parse(s));}
function price(value){return value===null?'시즌·과정별 안내 예정':value.toLocaleString('ko-KR')+'원';}
function fields(data){const map={termsNote:data.termsNote};for(const p of data.programs){for(const k of ['question','experience','duration','schedule','status','action'])map[p.id+'.'+k]=p[k];map[p.id+'.priceText']=price(p.priceKRW);}return map;}
const api={defaults,ids,names,statuses,clone,validate,parse,price,fields};if(typeof module!=='undefined')module.exports=api;else root.NaviOffers=api;
})(typeof window!=='undefined'?window:globalThis);
>>>>>>> 3c095eed537dfa5832b9e3e46b5301ec49908673
>>>>>>> Stashed changes
