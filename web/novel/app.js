import {loadPageData,renderAssessmentMeta} from './page-data.js?v=20261107-platform-score-2';
try{
 const data=await loadPageData();renderAssessmentMeta(data.snapshot,data.scored);
 if(document.querySelector('#library')){const {renderLibraryPage}=await import('./library-page.js?v=independent-synopsis');renderLibraryPage(data);document.querySelector("#works").removeAttribute("data-fallback");document.querySelectorAll("select[disabled],button[data-sort][disabled],#more-data[disabled]").forEach(el=>el.disabled=false);document.querySelector("#load-notice").textContent="";}
 if(document.querySelector('#batch')){const {renderRecords}=await import('./records-page.js?v=20261109-listed-0-1?v=20261107-platform-score-2');renderRecords(data);}
}catch(error){document.querySelector('#load-error').textContent=document.querySelector('#works[data-fallback]')?'高级筛选暂时未能加载，基础列表仍可阅读、搜索和打开详情。':'数据暂时未能加载，请刷新重试。';console.error(error);}
