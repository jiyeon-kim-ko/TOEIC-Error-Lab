/* V6: account-scoped local workspace; existing errorlab data untouched. */
(()=>{'use strict';
const prepRows=`agree|with|~에게 동의하다|I agree ___ your assessment.
agree|on|~에 합의하다|We agreed ___ a date for the meeting.
agree|to|제안·조건에 동의하다|They agreed ___ the proposed terms.
account|for|~을 설명하다, 차지하다|Online sales account ___ 40 percent of revenue.
apply|for|~에 지원하다, 신청하다|She applied ___ the vacant position.
apply|to|~에 적용되다, ~에 지원서를 제출하다|The policy applies ___ all employees.
apologize|for|~에 대해 사과하다|We apologize ___ the delay.
apologize|to|~에게 사과하다|He apologized ___ the customer.
belong|to|~에 속하다|This equipment belongs ___ the company.
care|for|~을 돌보다|The nurse cares ___ elderly patients.
care|about|~에 관심을 가지다|Our team cares ___ customer satisfaction.
comply|with|~을 준수하다|All staff must comply ___ safety regulations.
consist|of|~으로 구성되다|The committee consists ___ five members.
contribute|to|~에 기여하다|Training contributes ___ improved productivity.
cope|with|~에 대처하다|We must cope ___ rising costs.
deal|with|~을 처리하다|She deals ___ customer complaints.
depend|on/upon|~에 의존하다|The schedule depends ___ the weather.
differ|from|~와 다르다|This model differs ___ the previous one.
excel|at/in|~에 뛰어나다|She excels ___ project management.
focus|on/upon|~에 집중하다|The workshop focuses ___ leadership skills.
insist|on/upon|~을 주장하다|They insisted ___ receiving written confirmation.
interfere|with|~을 방해하다|Noise may interfere ___ the recording.
listen|to|~을 듣다|Please listen ___ the announcement.
look|at|~을 바라보다|Look ___ the chart on page five.
look|for|~을 찾다|We are looking ___ qualified applicants.
look|into|~을 조사하다|The manager will look ___ the complaint.
object|to|~에 반대하다|Several members objected ___ the proposal.
participate|in|~에 참여하다|Staff can participate ___ the workshop.
refer|to|~을 언급하다, 참조하다|Please refer ___ the instruction manual.
rely|on/upon|~에 의존하다|We rely ___ accurate data.
reply|to|~에 답하다|Please reply ___ this email.
respond|to|~에 응답하다|The team responded ___ the inquiry.
result|in|~을 초래하다|The error resulted ___ a financial loss.
result|from|~에서 비롯되다|The financial loss resulted ___ an error.
specialize|in|~을 전문으로 하다|The firm specializes ___ tax law.
succeed|in|~에 성공하다|She succeeded ___ reducing costs.
suffer|from|~으로 고통받다|The region suffers ___ water shortages.
wait|for|~을 기다리다|Please wait ___ further instructions.`;
const comparisons=`arrive at|reach|도착하다
participate in|attend|참여하다 / 참석하다
reply to|answer|답하다
respond to|answer|응답하다
listen to|hear|귀 기울이다 / 들리다
look at|see|바라보다 / 보다
look for|seek|찾다
talk about|discuss|~에 대해 이야기하다 / 논의하다
comply with|obey|준수하다
enter into (a contract)|enter (a building)|계약을 체결하다 / 장소에 들어가다
apologize for|regret|~에 사과하다 / 유감스럽게 여기다
cope with|handle|대처하다 / 처리하다
look into|investigate|조사하다
object to|oppose|반대하다
account for|explain|설명하다`;
const errors=`discuss the issue|discuss about the issue|문제를 논의하다
attend the meeting|attend to the meeting|회의에 참석하다
reach the destination|reach at the destination|목적지에 도착하다
enter the building|enter into the building|건물에 들어가다 (일반적인 장소 진입)
approach the customer|approach to the customer|고객에게 다가가다
contact the manager|contact with the manager|관리자에게 연락하다
mention the problem|mention about the problem|문제를 언급하다
oppose the proposal|oppose to the proposal|제안에 반대하다
resemble her mother|resemble with her mother|어머니를 닮다
access the information|access to the information|정보에 접근하다 (동사 access)
address the issue|address to the issue|문제를 다루다`;
const dual=`increase|Sales increased.|increase sales|증가하다 / 증가시키다
decrease|Prices decreased.|decrease prices|감소하다 / 감소시키다
improve|Productivity improved.|improve productivity|개선되다 / 개선하다
change|The schedule changed.|change the schedule|변경되다 / 변경하다
open|The store opens.|open the store|열리다 / 열다
close|The store closes.|close the store|닫히다 / 닫다
operate|The machine operates.|operate the machine|작동하다 / 작동시키다
run|The system runs.|run a business|작동하다 / 운영하다
start|The meeting starts.|start the meeting|시작되다 / 시작하다
end|The event ends.|end the event|끝나다 / 끝내다
grow|Sales grow.|grow vegetables|증가하다 / 재배하다
expand|The business expands.|expand the business|확장되다 / 확장하다
move|The train moves.|move the furniture|움직이다 / 옮기다
begin|The class begins.|begin the class|시작되다 / 시작하다
continue|The service continues.|continue the service|계속되다 / 계속하다`;
const cats=['자동사 + 전치사','자동사 vs. 타동사','타동사 전치사 오류','자동사·타동사 모두 가능','기타 동사 구문','혼동 표현 비교'];
const seed=[];const add=(c,en,ko,extra='',quiz='',answers=[])=>seed.push({id:'v6-seed-'+(seed.length+1),cat:c,en,ko,extra,quiz,answers,rating:'',history:[]});
prepRows.split('\n').forEach(s=>{let [v,p,k,q]=s.split('|');add(cats[0],v+' '+p,k,q.replace('___',p.split('/')[0]),q,p.split('/'))});
comparisons.split('\n').forEach(s=>{let [a,b,k]=s.split('|');add(cats[1],a+' ↔ '+b,k,'왼쪽: 전치사 결합 / 오른쪽: 직접 목적어 (뜻·용법이 완전히 같지는 않음)')});
errors.split('\n').forEach(s=>{let [a,b,k]=s.split('|');add(cats[2],a,k,'비교: '+b+' — 해당 의미의 동사 용법 기준')});
dual.split('\n').forEach(s=>{let [v,a,b,k]=s.split('|');add(cats[3],v,k,'자동사: '+a+' / 타동사: '+b)});
add(cats[4],'hesitate to V','~하기를 주저하다','to는 전치사가 아니라 부정사 표지');add(cats[5],'result in ↔ result from','~을 초래하다 ↔ ~에서 비롯되다','원인 result in 결과 / 결과 result from 원인');add(cats[5],'access information ↔ have access to information','정보에 접근하다 ↔ 정보에 접근할 수 있다','access: 동사 ↔ 명사');add(cats[5],'Sales increased. / Prices were increased.','매출이 증가했다 / 가격이 인상되었다','자동사 능동태 / 타동사 수동태');
let state,owner,category='',mode='all',weak=false,query='',session=null,selected=new Set();
const key=()=> 'errorlab-v6-workspace:'+profile;
function init(){if(owner===profile&&state)return;owner=profile;category='';mode='all';weak=false;query='';session=null;selected.clear();try{let raw=window.el72Storage.getItem(key());state=raw?JSON.parse(raw):null;if(state&&(!Array.isArray(state.cards)||!Array.isArray(state.notes)||!Array.isArray(state.memos)||!Array.isArray(state.categories)))throw Error('형식 오류')}catch(e){state=null;notify('V6 저장 자료를 읽지 못했습니다. 원본은 자동 덮어쓰기하지 않습니다.');owner=null;throw e}if(!state)state={version:1,cards:JSON.parse(JSON.stringify(seed)),categories:[...cats],notes:[],memos:[]};}
function save(){try{window.el72Storage.setItem(key(),JSON.stringify(state));return true}catch(e){notify('V6 저장 실패 — 공간을 확보하거나 전용 백업을 내려받으세요.');return false}}
const statuses=[['','미평가'],['known','외움'],['weak','헷갈림'],['miss','모름']];const status=x=>statuses.find(a=>a[0]===x)?.[1]||'미평가';const opt=(arr,v)=>arr.map(([a,b])=>`<option value="${E(a)}" ${a===v?'selected':''}>${E(b)}</option>`).join('');
function button(t,fn,p){let b=document.createElement('button');b.textContent=t;b.onclick=fn;p.append(b);return b}
function active(){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab))}
function visible(){return state.cards.filter(x=>(!category||x.cat===category)&&(!weak||x.rating!=='known')&&(!query||norm([x.en,x.ko,x.extra,x.cat].join(' ')).includes(norm(query))))}
function mark(x,r){x.rating=r;x.history=[...(x.history||[]),{at:now(),rating:r}].slice(-100);save()}
function cards(){active();let a=visible();$('view').innerHTML=`<div class="panel"><h2>📚 핵심 암기장</h2><p class="muted">전체 ${state.cards.length}개 · 외움 ${state.cards.filter(x=>x.rating==='known').length}개 · 미암기 ${state.cards.filter(x=>x.rating!=='known').length}개</p><div class="grid"><label>카테고리<select id="v6cat">${opt([['','전체'],...state.categories.map(c=>[c,c])],category)}</select></label><label>검색<input id="v6query" value="${E(query)}" placeholder="영어·뜻·예문"></label></div><div class="row" id="v6modes"></div><label><input type="checkbox" id="v6weak" style="width:auto;display:inline" ${weak?'checked':''}> 미암기만 보기 (미평가·헷갈림·모름)</label><div class="row" id="v6actions"></div><small>체크한 항목이 있으면 그 항목만 테스트/출력</small></div><div class="panel" id="v6list"></div>`;
$('v6cat').onchange=e=>{category=e.target.value;selected.clear();cards()};$('v6query').oninput=e=>{query=e.target.value;selected.clear();drawList()};$('v6weak').onchange=e=>{weak=e.target.checked;selected.clear();cards()};[['all','모두 보기'],['ko','뜻 가리기'],['en','영어 가리기'],['prep','전치사 가리기']].forEach(([m,t])=>{let b=button(t,()=>{mode=m;cards()},$('v6modes'));if(mode===m)b.classList.add('primary')});let p=$('v6actions');button('＋ 항목',()=>editCard(),p);button('카테고리 관리',manageCats,p);button('일괄 등록',bulkCards,p);button('플래시카드 테스트',()=>start('flash'),p);button('전치사 4지선다',()=>start('choice'),p);button('전치사 직접 입력',()=>start('write'),p);button('PDF 암기장',()=>printCards(false),p);button('PDF 시험지',()=>printCards(true),p);drawList()}
function drawList(){let a=visible(),p=$('v6list');p.innerHTML='';let h=document.createElement('div');h.className='row';h.textContent=`현재 ${a.length}개 · 체크 ${a.filter(x=>selected.has(x.id)).length}개 `;button('현재 전체 체크',()=>{a.forEach(x=>selected.add(x.id));drawList()},h);button('체크 해제',()=>{selected.clear();drawList()},h);p.append(h);for(let x of a){let row=document.createElement('article');row.className='item';let line=document.createElement('div');line.className='row';let ck=document.createElement('input');ck.type='checkbox';ck.style.width='auto';ck.checked=selected.has(x.id);ck.onchange=()=>{ck.checked?selected.add(x.id):selected.delete(x.id);drawList()};line.append(ck);let tag=document.createElement('small');tag.textContent=x.cat+' · '+status(x.rating);line.append(tag);row.append(line);let en=x.en;if(mode==='prep'&&x.answers?.length)en=x.en.split(' ').slice(0,-1).join(' ')+' ___';for(let [text,hide] of [[en,mode==='en'||(mode==='prep'&&x.answers?.length)],[x.ko,mode==='ko']]){let d=document.createElement('div');if(hide){let b=button(mode==='prep'&&text===en?en:'눌러서 공개',()=>{b.replaceWith(document.createTextNode(mode==='prep'&&text===en?x.en:text))},d)}else d.textContent=text;row.append(d)}if(mode==='all'&&x.extra){let t=document.createElement('small');t.textContent=x.extra;row.append(t)}let actions=document.createElement('div');actions.className='row';for(let [r,t] of statuses.slice(1))button(t,()=>{mark(x,r);drawList()},actions);button('수정',()=>editCard(x),actions);button('삭제',()=>{if(confirm('이 암기 항목을 삭제할까요?')){state.cards=state.cards.filter(y=>y.id!==x.id);selected.delete(x.id);save();cards()}},actions);row.append(actions);p.append(row)}if(!a.length)p.append('표시할 항목이 없습니다.')}
function dialog(html,fn){let m=$('modal');m.innerHTML=`<form id="v6form">${html}<div class="row"><button type="submit" class="primary">저장</button><button type="button" id="v6cancel">취소</button></div></form>`;$('v6cancel').onclick=()=>m.close();$('v6form').onsubmit=e=>{e.preventDefault();if(fn(Object.fromEntries(new FormData(e.target)))!==false)m.close()};m.showModal()}
function editCard(x={}){dialog(`<h2>암기 항목</h2><label>카테고리<select name="cat">${opt(state.categories.map(c=>[c,c]),x.cat||category||state.categories[0])}</select></label>${field('en','영어',x.en)}${field('ko','뜻',x.ko)}${field('extra','예문·비교·메모',x.extra,'area')}${field('quiz','전치사 퀴즈 문장 (빈칸 ___ 하나)',x.quiz)}${field('answers','허용 정답 (쉼표 또는 / 구분)',(x.answers||[]).join(','))}`,v=>{if(!v.en.trim()||!v.ko.trim())return alert('영어와 뜻을 입력하세요.'),false;let answers=v.answers.split(/[,/]/).map(t=>t.trim()).filter(Boolean);if((v.quiz||answers.length)&&(!answers.length||(v.quiz.match(/___/g)||[]).length!==1))return alert('퀴즈 문장과 허용 정답을 함께 입력하세요.'),false;let z={...x,...v,id:x.id||id(),rating:x.rating||'',history:x.history||[],answers};if(x.id)Object.assign(x,z);else state.cards.push(z);save();cards()})}
function manageCats(){let m=$('modal');m.innerHTML='<h2>카테고리 관리</h2><div id="v6cats"></div><input id="v6newcat" placeholder="새 카테고리"><div class="row" id="v6catbuttons"></div>';let p=$('v6cats');state.categories.forEach(c=>{let d=document.createElement('div');d.className='row';d.append(document.createTextNode(c));button('이름 변경',()=>{let n=prompt('새 이름',c)?.trim();if(!n||state.categories.includes(n))return;state.categories=state.categories.map(y=>y===c?n:y);state.cards.forEach(x=>{if(x.cat===c)x.cat=n});if(category===c)category=n;save();m.close();cards()},d);button('삭제',()=>{if(state.cards.some(x=>x.cat===c))return alert('항목을 다른 카테고리로 이동한 뒤 삭제하세요.');if(state.categories.length===1)return alert('최소 한 개의 카테고리가 필요합니다.');if(confirm('빈 카테고리를 삭제할까요?')){state.categories=state.categories.filter(y=>y!==c);if(category===c)category='';save();m.close();cards()}},d);p.append(d)});button('추가',()=>{let n=$('v6newcat').value.trim();if(n&&!state.categories.includes(n)){state.categories.push(n);save();m.close();cards()}},$('v6catbuttons'));button('닫기',()=>m.close(),$('v6catbuttons'));m.showModal()}
function bulkCards(){dialog(`<h2>암기장 일괄 등록</h2><p>한 줄에 영어와 뜻을 탭 또는 | 로 구분하거나 JSON 배열 [{"en":"...","ko":"...","cat":"...","extra":"...","quiz":"... ___ ...","answers":["with"]}]을 붙여넣으세요.</p><label>기본 카테고리<select name="cat">${opt(state.categories.map(c=>[c,c]),category||state.categories[0])}</select></label>${field('raw','내용','','area')}`,v=>{try{let a=v.raw.trim().startsWith('[')?JSON.parse(v.raw):v.raw.trim().split('\n').filter(Boolean).map(s=>{let [en,ko,extra='']=s.split(/\t|\|/);return{en,ko,extra}});if(!Array.isArray(a)||!a.length||a.some(x=>typeof x.en!=='string'||!x.en.trim()||typeof x.ko!=='string'||!x.ko.trim()||(x.answers!==undefined&&(!Array.isArray(x.answers)||x.answers.some(y=>typeof y!=='string')))||(x.quiz&&((String(x.quiz).match(/___/g)||[]).length!==1||!x.answers?.length))))throw Error('항목 형식 확인');let n=0;for(let x of a){let c=String(x.cat||v.cat);if(!state.categories.includes(c))state.categories.push(c);if(state.cards.some(y=>y.cat===c&&norm(y.en)===norm(x.en)&&norm(y.ko)===norm(x.ko)))continue;state.cards.push({id:id(),cat:c,en:x.en,ko:x.ko,extra:String(x.extra||''),quiz:String(x.quiz||''),answers:x.answers||[],rating:'',history:[]});n++}save();cards();notify(n+'개 추가 (중복 제외)')}catch(e){alert(e.message);return false}})}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function scope(){let a=visible(),b=a.filter(x=>selected.has(x.id));return b.length?b:a}
function start(type){let a=scope().filter(x=>type==='flash'||(x.quiz&&x.answers?.length));if(!a.length)return alert('선택 범위에 학습 가능한 항목이 없습니다.');session={type,queue:shuffle(a),i:0,rows:[],reveal:false,done:false,reverse:mode==='en',sid:id()};quiz()}
function quiz(){let s=session;if(!s)return cards();let x=s.queue[s.i];active();if(!x){$('view').innerHTML=`<div class="panel"><h2>학습 완료</h2><p>${s.rows.length}개 · 확실한 정답/외움 ${s.rows.filter(r=>r.rating==='known').length}개 · 헷갈림 ${s.rows.filter(r=>r.rating==='weak').length}개 · 오답/모름 ${s.rows.filter(r=>r.rating==='miss').length}개</p><div id="v6end" class="row"></div><div class="pre">${E(s.rows.filter(r=>r.rating!=='known').map(r=>r.en+' — '+r.ko+' / 내 답: '+(r.mine||'자기평가')).join('\n'))}</div></div>`;button('취약 항목 다시 학습',()=>{let a=s.rows.filter(r=>r.rating!=='known').map(r=>state.cards.find(x=>x.id===r.id)).filter(Boolean);if(!a.length)return alert('취약 항목이 없습니다.');session={...s,queue:shuffle(a),i:0,rows:[],reveal:false,done:false,sid:id()};quiz()},$('v6end'));button('암기장 돌아가기',()=>{session=null;cards()},$('v6end'));return}
$('view').innerHTML=`<div class="panel"><small>${s.i+1} / ${s.queue.length}</small><h2>${s.type==='flash'?'플래시카드':'전치사 퀴즈'}</h2><h3>${E(s.type==='flash'?(s.reverse?x.ko:x.en):x.quiz)}</h3>${s.type!=='flash'?`<p>${E(x.ko)}</p>`:''}<div id="v6answer"></div><div class="row" id="v6quizbuttons"></div><div class="row" id="v6quit"></div></div>`;let p=$('v6quizbuttons');button('암기장 돌아가기',()=>{session=null;cards()},$('v6quit'));
function finish(r,mine='',correct){mark(x,r);s.rows.push({id:x.id,en:x.en,ko:x.ko,rating:r,mine,correct});if(typeof el52Record==='function')el52Record('V6 암기장',{문제:s.type==='flash'?(s.reverse?x.ko:x.en):x.quiz,뜻:x.ko,정답:s.type==='flash'?(s.reverse?x.en:x.ko):x.answers.join('/'),내답:mine,태그:[x.cat],correct,conf:r==='known'?'sure':r==='weak'?'unsure':'',자기평가:r},s.sid);s.i++;s.reveal=false;s.done=false;quiz()}
if(s.type==='flash'){button('정답 보기',()=>{p.innerHTML='';$('v6answer').textContent=(s.reverse?x.en:x.ko)+' · '+x.extra;for(let [r,t] of statuses.slice(1))button(t,()=>finish(r),p)},p);return}
function check(mine){if(s.done)return;s.done=true;let ok=x.answers.some(a=>norm(a)===norm(mine));p.innerHTML='';$('v6answer').textContent=(ok?'정답! ':'오답 · 내 답: '+mine+' / ')+'정답: '+x.answers.join(' / ')+' · '+x.extra;if(ok){button('확실히 맞음',()=>finish('known',mine,true),p);button('헷갈려서 맞음',()=>finish('weak',mine,true),p)}else button('다음 (모름)',()=>finish('miss',mine,false),p)}
if(s.type==='write'){let f=document.createElement('form');let input=document.createElement('input');input.placeholder='전치사 입력';input.autocomplete='off';let b=document.createElement('button');b.type='submit';b.textContent='채점';f.append(input,b);p.append(f);f.onsubmit=e=>{e.preventDefault();if(input.value.trim())check(input.value)};input.focus()}else{let good=x.answers[0],pool=['at','in','on','to','for','from','with','of','about','into','by','upon','over'].filter(a=>!x.answers.includes(a)&&!(x.en.startsWith('agree ')&&['with','on','to'].includes(a))&&!(x.en.startsWith('care ')&&['for','about'].includes(a))&&!(x.en.startsWith('look ')&&['at','for','into'].includes(a)));shuffle([good,...shuffle(pool).slice(0,3)]).forEach(a=>button(a,()=>check(a),p))}}
function printCards(test){let a=scope();if(!a.length)return alert('출력 항목이 없습니다.');let direction=mode==='en'?'en':mode==='prep'?'prep':'ko';if(test&&direction==='prep')a=a.filter(x=>x.quiz&&x.answers?.length);if(!a.length)return alert('전치사 퀴즈 항목이 없습니다.');let q=x=>direction==='en'?x.ko:direction==='prep'?x.quiz+' ('+x.ko+')':x.en;let ans=x=>direction==='en'?x.en:direction==='prep'?x.answers.join(' / '):x.ko;printDoc(test?'암기장 시험지':'핵심 암기장',`<div class="pr-columns cols-2">${a.map((x,i)=>`<div class="pr-card">${i+1}. ${E(test?q(x):x.en)}<br>${test?'<div class="pr-write"></div>':E(x.ko)+'<br>'+E(x.extra)}</div>`).join('')}</div>${test?`<div class="pr-newpage"><h2>정답지</h2><div class="pr-columns cols-2">${a.map((x,i)=>`<div class="pr-card">${i+1}. ${E(ans(x))}</div>`).join('')}</div></div>`:''}`,cards)}
function printDoc(title,body,back){$('view').innerHTML=`<div class="row no-print" id="v6printactions"></div><div class="pr-sheet"><div class="pr-head"><h2>${E(title)}</h2><small>${day()}</small></div>${body}</div>`;button('인쇄 / PDF 저장',()=>window.print(),$('v6printactions'));button('돌아가기',back,$('v6printactions'))}
function notes(){active();$('view').innerHTML='<div class="panel"><h2>📝 나만의 문법 노트</h2><div class="row" id="v6noteactions"></div><input id="v6notesearch" placeholder="제목·개념·카테고리 검색"></div><div class="panel" id="v6notelist"></div>';button('＋ 문법 노트',()=>editNote(),$('v6noteactions'));button('전체 노트 PDF',()=>printDoc('나만의 문법 노트',state.notes.map(notePrint).join(''),notes),$('v6noteactions'));$('v6notesearch').oninput=drawNotes;drawNotes()}
function notePrint(n){return `<div class="pr-card"><h3>${E(n.title)} · ${E(n.cat)}</h3><div class="pre">${E(n.body)}</div><p class="pre">예문: ${E(n.example)}\n헷갈린 점: ${E(n.confusion)}\n주의: ${E(n.caution)}</p></div>`}
function drawNotes(){let p=$('v6notelist');p.innerHTML='';let q=norm($('v6notesearch').value);for(let n of state.notes.filter(x=>norm([x.title,x.cat,x.body].join(' ')).includes(q))){let d=document.createElement('article');d.className='item';d.innerHTML=`<h3>${E(n.title)}</h3><small>${E(n.cat)} · ${'★'.repeat(+n.priority||1)} · ${E(status(n.rating))}</small><div class="pre">${E(n.body)}</div><details><summary>예문·주의사항·연결 오답</summary><div class="pre">${E([n.example,n.confusion,n.caution].filter(Boolean).join('\n'))}</div></details>`;let details=d.querySelector('details');for(let rid of n.links||[]){let x=data.items[rid];if(x&&!x.deleted)button('오답: '+(x.title||source(x)),()=>edit(x.kind,x),details)}let a=document.createElement('div');a.className='row';button('수정',()=>editNote(n),a);button('PDF',()=>printDoc(n.title,notePrint(n),notes),a);button('복습 프롬프트 복사',async()=>{let text='다음 문법 노트를 검토하고 개념 설명, 문장 구조, 혼동 비교 및 정답 비공개 4지선다 10문제를 만들어 줘.\n'+JSON.stringify(n,null,2);try{await navigator.clipboard.writeText(text);notify('복사 완료')}catch{prompt('복사할 내용',text)}},a);button('삭제',()=>{if(confirm('이 문법 노트를 삭제할까요?')){state.notes=state.notes.filter(x=>x.id!==n.id);save();notes()}},a);d.append(a);p.append(d)}if(!p.children.length)p.append('직접 부족한 문법을 정리해 보세요.')}
function editNote(n={}){let choices=items().filter(x=>x.kind==='errors');dialog(`<h2>문법 노트 작성</h2>${field('title','제목',n.title)}${field('cat','카테고리',n.cat)}${field('body','핵심 개념',n.body,'area')}${field('example','예문',n.example,'area')}${field('confusion','내가 헷갈린 부분',n.confusion,'area')}${field('caution','주의사항',n.caution,'area')}<label>중요도<select name="priority">${opt([['1','★'],['2','★★'],['3','★★★']],n.priority||'1')}</select></label><label>이해 상태<select name="rating">${opt(statuses,n.rating||'')}</select></label><label>관련 오답 (여러 개 선택 가능)<select id="v6links" multiple size="5">${choices.map(x=>`<option value="${E(x.id)}" ${(n.links||[]).includes(x.id)?'selected':''}>${E(source(x)+' '+(x.title||x.body||'').slice(0,70))}</option>`).join('')}</select></label>`,v=>{if(!v.title.trim())return alert('제목을 입력하세요.'),false;let z={...n,...v,id:n.id||id(),links:[...$('v6links').selectedOptions].map(o=>o.value),updated:now()};if(n.id)Object.assign(n,z);else state.notes.push(z);save();notes()})}
function homeMemo(){let panel=document.createElement('div');panel.className='panel no-print';panel.innerHTML='<h2>📌 나의 학습 메모</h2><p class="muted">직접 정하는 취약점·공부 목표·할 일</p><div class="row" id="v6memoactions"></div><div id="v6memolist"></div>';let view=$('view');view.insertBefore(panel,view.children[1]||null);button('＋ 메모',()=>editMemo(),$('v6memoactions'));let hideDone=false;button('완료 항목 숨기기 / 보기',()=>{hideDone=!hideDone;draw()},$('v6memoactions'));function draw(){let p=$('v6memolist');p.innerHTML='';for(let m of [...state.memos].sort((a,b)=>Number(b.pin)-Number(a.pin)||b.updated-a.updated).filter(x=>!hideDone||!x.done)){let d=document.createElement('article');d.className='item';d.innerHTML=`<small>${m.pin?'📌 ':''}${E(m.cat)}</small><div class="pre" style="${m.done?'text-decoration:line-through;opacity:.65':''}">${E(m.text)}</div>`;let a=document.createElement('div');a.className='row';button(m.done?'완료 취소':'완료',()=>{m.done=!m.done;save();draw()},a);button(m.pin?'고정 해제':'상단 고정',()=>{m.pin=!m.pin;save();draw()},a);button('수정',()=>editMemo(m),a);button('삭제',()=>{if(confirm('메모를 삭제할까요?')){state.memos=state.memos.filter(x=>x.id!==m.id);save();draw()}},a);d.append(a);p.append(d)}if(!p.children.length)p.append('부족한 문법이나 다음 공부 계획을 적어 두세요.')}draw()}
function editMemo(m={}){dialog(`<h2>학습 메모</h2><label>분류<select name="cat">${opt(['현재 부족한 개념','집중 암기','이번 주 목표','오늘 할 일','자유 메모'].map(x=>[x,x]),m.cat||'현재 부족한 개념')}</select></label>${field('text','내용',m.text,'area')}`,v=>{if(!v.text.trim())return false;let z={...m,...v,id:m.id||id(),updated:now(),pin:!!m.pin,done:!!m.done};if(m.id)Object.assign(m,z);else state.memos.push(z);save();render()})}
function settings(){let p=document.createElement('div');p.className='panel';p.innerHTML='<h2>V6 암기장·문법 노트·메모 백업</h2><p>새 메뉴는 이 기기와 로그인 계정별로 로컬 저장됩니다. 기존 Firebase 동기화 및 기존 JSON 백업과 별도입니다.</p><div class="row" id="v6backup"></div><label>V6 전용 백업 복원 (새 자료로 교체)<input id="v6restore" type="file" accept=".json"></label>';$('view').append(p);button('V6 전용 JSON 백업',()=>download('errorlab-v6-workspace.json',JSON.stringify(state,null,2),'application/json'),$('v6backup'));$('v6restore').onchange=async e=>{try{let z=JSON.parse(await e.target.files[0].text());if(z.version!==1||!Array.isArray(z.cards)||!Array.isArray(z.categories)||!z.categories.length||!Array.isArray(z.notes)||!Array.isArray(z.memos)||z.categories.some(c=>typeof c!=='string')||z.cards.some(x=>!x||typeof x.en!=='string'||typeof x.ko!=='string'||typeof x.id!=='string'||!z.categories.includes(x.cat)||!Array.isArray(x.answers)||x.answers.some(a=>typeof a!=='string'))||z.notes.some(n=>!n||typeof n.title!=='string'||typeof n.id!=='string')||z.memos.some(m=>!m||typeof m.text!=='string'||typeof m.id!=='string'))throw Error('V6 전용 백업 형식 불일치');if(!confirm('현재 V6 자료를 이 백업으로 교체할까요? 기존 오답·단어 기록에는 영향이 없습니다.'))return;state=z;category='';selected.clear();session=null;save();render();notify('V6 백업 복원 완료')}catch(err){notify('복원 실패: '+err.message)}}}
for(let [k,t] of [['memory6','📚 암기장'],['notes6','📝 나의 문법 노트']]){tabs[k]=t;let b=document.createElement('button');b.dataset.tab=k;b.textContent=t;$('nav').append(b)}
let base=render;render=function(){try{init()}catch(e){if(['memory6','notes6'].includes(tab)){$('view').textContent='V6 저장 자료 읽기 실패. 기존 자료 보호를 위해 편집을 중단했습니다.';return}return base()}if(tab==='memory6'){session=null;return cards()}if(tab==='notes6')return notes();session=null;base();if(tab==='home')homeMemo();if(tab==='settings')settings()};render();
// V7 integration: open a prefilled editor; user confirms the new entry.
window.elV7AddGrammar=x=>{init();go('notes6');editNote({title:(x.tags||[]).join(' · ')||x.title,cat:(x.tags||[])[0]||'',body:x.v7?.concept||x.mean||'',example:x.body||'',confusion:x.reason||'',caution:'',links:[x.id],rating:'weak'})};
window.elV7AddMemory=x=>{init();go('memory6');editCard({extra:'출처: '+source(x)+'\n'+(x.v7?.vocab||x.mean||'')})};
})();
