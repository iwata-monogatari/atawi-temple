import{s as g}from"./temple-search.B5vOX8Yh.js";import"./hoisted.9srC6PnO.js";const i=document.querySelector("[data-temples]"),o=document.querySelector("#search-form"),_=document.querySelector("#results"),m=document.querySelector("#result-count"),u=document.querySelector("#purpose-note"),h=document.querySelector("#active-district-return");if(!i||!o||!_||!m||!u||!i.dataset.temples||!i.dataset.districts||!i.dataset.purposes)throw new Error("Search UI failed to initialize.");const p=JSON.parse(i.dataset.temples),v=JSON.parse(i.dataset.purposes),k=JSON.parse(i.dataset.districts),b=new Map(k.map(t=>[t.district_id,t.name])),j=new Map(k.map(t=>[t.district_id,t]));function L(t){return b.get(t.district_id)||"地区未確定"}function y(t){return["未確認","調査中","対象外"].includes(t)}function $(t,e="確認中"){return!t||y(t)?e:t}function a(t){return String(t).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function q(){const t=new URLSearchParams(window.location.search);for(const e of o.elements)(e instanceof HTMLInputElement||e instanceof HTMLSelectElement)&&e.name&&(e.value=t.get(e.name)||"")}function N(t){const e=new URLSearchParams;for(const[c,n]of Object.entries(t))typeof n=="string"&&n&&e.set(c,n);const s=e.toString();history.replaceState(null,"",s?`?${s}`:window.location.pathname)}function O(t,e){const s=y(t.name_kana)?"":`<p class="kana">${a(t.name_kana)}</p>`,c=L(t),n=t.detail_page!==!1,r=n?`<a href="/temples/${a(t.slug)}/" data-track-click="temple_detail_click">${a(t.name)}</a>`:a(t.name),d=e.map(({id:S,label:w})=>`<p class="match-reason"><strong>${a(w)}</strong>${a(t.purpose_reasons[S])}</p>`).join(""),l=n?"":`<p class="pending-text">現地の状況は未確認です。<br><a href="/temples/${a(t.slug)}/#temple-basic" data-track-click="temple_detail_click">${a(t.name)}の基本情報を見る</a></p>`;return`
        <article class="temple-card">
          <div class="card-topline">
            <span class="status status-${a(t.status)}">${a(t.display_status_label)}</span>
            <span>${a(c)}</span>
          </div>
          <h3>${r}</h3>
          ${s}
          ${d}
          <dl class="compact-list">
            <div><dt>住所</dt><dd>${a(t.address)}</dd></div>
            <div><dt>宗派</dt><dd>${a(t.sect)}</dd></div>
          </dl>
          <details>
            <summary>ご本尊・創建・概要</summary>
            <dl class="compact-list">
              <div><dt>資料上の本尊</dt><dd>${a($(t.main_deity))}</dd></div>
              <div><dt>現在の確認状況</dt><dd>${a(t.main_deity_status||"未確認")}</dd></div>
              <div><dt>創建・年代</dt><dd>${a($(t.founded_period,"調査中"))}</dd></div>
            </dl>
            <p>${a(t.page_summary)}</p>
          </details>
          ${n?`<a class="temple-card-action" href="/temples/${a(t.slug)}/" data-track-click="temple_detail_click">${a(t.name)}の詳細を見る</a>`:l}
        </article>
      `}function M(t){const e=[];for(const[s,c]of Object.entries({q:"キーワード",district:"地区",sect:"宗派",purpose:"目的",status:"状態"})){if(!t[s])continue;const n={...t,[s]:""},r=g(p,n,v).matches.length;if(!r||r===p.length)continue;const d=new URLSearchParams(Object.entries(n).filter(([,l])=>l));e.push(`<a href="/search/?${a(d.toString())}" data-track-click="temple_search_refine">${c}を外して${r}件を見る</a>`)}return`
        <div class="empty">
          <strong>この条件に合う記録がありません。</strong>
          <p>寺院名の一部か、実家の町名だけで探してみてください。</p>
          <div class="plain-actions">${e.join("")}<a href="/topics/bodaiji/bodaiji-02/">菩提寺がわからないときの調べ方</a></div>
        </div>
      `}function P(t){if(!h)return;const e=j.get(t.district);h.innerHTML=e?`<a href="/areas/${a(e.slug)}/" data-track-click="temple_area_click">${a(e.name)}地区へ戻る</a>`:""}function f(){const t=Object.fromEntries(new FormData(o).entries()),{matches:e,activePurposes:s}=g(p,t,v);N(t),P(t),m.textContent=`${e.length}件見つかりました`,u.hidden=!s.length,u.textContent=s.map(({description:c})=>c).join(" "),_.innerHTML=e.length?e.map(c=>O(c,s)).join(""):M(t)}q();f();o.addEventListener("input",f);o.addEventListener("submit",t=>{t.preventDefault(),f(),m.focus()});
