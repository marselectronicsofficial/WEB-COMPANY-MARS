// Keep drafts local. Inputs have no name and the fallback link carries only blank fields.
const quote=document.querySelector<HTMLFormElement>("[data-quotation]");
if(quote){
  const review=quote.querySelector<HTMLElement>("[data-quote-review]")!;
  const preview=review.querySelector("p")!;
  const link=review.querySelector("a")!;
  const inputs=[...quote.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>("input,textarea")];
  function clearDraft(){
    review.hidden=true;
    link.removeAttribute("href");
    preview.textContent="";
  }
  quote.addEventListener("input",()=>{
    clearDraft();
    inputs.forEach(field=>field.setCustomValidity(""));
  });
  quote.addEventListener("submit",e=>{
    e.preventDefault();
    const blank=inputs.find(field=>!field.value.trim());
    if(blank){
      blank.setCustomValidity(document.documentElement.lang.startsWith("id")?"Lengkapi bagian ini.":"Complete this field.");
      blank.reportValidity();
      return;
    }
    const message=[quote.dataset.intro,...inputs.map(field=>
      field.closest("label")!.querySelector("span")!.textContent+": "+field.value.trim()
    )].join("\n");
    preview.textContent=message;
    link.href="https://wa.me/"+quote.dataset.phone+"?text="+encodeURIComponent(message);
    review.hidden=false;
    preview.focus();
  });
  window.addEventListener("pageshow",clearDraft);
  document.querySelector("[data-quote-fallback]")?.remove();
  quote.hidden=false;
}

document.querySelectorAll<HTMLAnchorElement>("[data-photo]").forEach(anchor=>{
  const dialog=anchor.closest("li")!.querySelector("dialog")!;
  if(!dialog.showModal)return;
  const range=dialog.querySelector("input");
  const before=dialog.querySelector<HTMLImageElement>("[data-before]");
  if(range && before){
    const compare=()=>{before.style.clipPath="inset(0 "+(100-range.valueAsNumber)+"% 0 0)"};
    range.addEventListener("input",compare);
    compare();
  }
  anchor.addEventListener("click",e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    dialog.querySelectorAll<HTMLImageElement>("img[data-full]").forEach(img=>{
      if(!img.hasAttribute("src"))img.src=img.dataset.full!;
    });
    dialog.showModal();
  });
  dialog.addEventListener("click",e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
  });
});
