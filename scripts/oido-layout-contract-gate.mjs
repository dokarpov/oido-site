// Oído layout mechanical gate, R01.22. Input: measured DOM records, never invented pixels.
// This evaluator is intentionally independent of browser collection. Synthetic tests do not establish UI acceptance.
export function evaluateLayout(input) {
  const failures=[], blocked=[], observations=[];
  const fail=(id,msg)=>failures.push({id,msg});
  const block=(id,msg)=>blocked.push({id,msg});
  const finite=x=>typeof x==="number"&&Number.isFinite(x);
  const items=Array.isArray(input?.checks)?input.checks:[];
  if(!input?.revision||!input?.route||!input?.fixture||!input?.viewport?.width||!input?.viewport?.height)block("context","Missing actual revision, route, fixture or viewport");
  if(!items.length)block("coverage","No measured checks");
  const required=new Set(input?.requiredIds??[]);
  if(!required.size)block("coverage","No declared required check IDs");
  const seen=new Set();
  for(const c of items){
    if(!c.id||seen.has(c.id)){block("coverage","Missing or duplicate check ID");continue}
    seen.add(c.id);
    const numeric=(key)=>{if(!finite(c[key])){block(c.id,"Missing measured "+key);return false}return true};
    if(c.kind==="axis"||c.kind==="centerline"){
      if(numeric("a")&&numeric("b")&&Math.abs(c.a-c.b)>2)fail(c.id,"Alignment delta exceeds 2 CSS px");
    }else if(c.kind==="target"){
      if(numeric("width")&&numeric("height")&&(c.width<44||c.height<44))fail(c.id,"Touch target below 44 × 44 CSS px");
    }else if(c.kind==="flat-boundary"||c.kind==="category-boundary"){
      if(numeric("visibleCount")&&numeric("actualCount")&&c.actualCount!==Math.max(0,c.visibleCount-1))fail(c.id,"Wrong number of between-only boundaries");
    }else if(c.kind==="section-boundary"){
      if(typeof c.present!=="boolean")block(c.id,"Missing section presence");
      else if(numeric("actualCount")&&c.actualCount!==(c.present?1:0))fail(c.id,"Absent or duplicate section boundary");
    }else if(c.kind==="overflow"){
      if(numeric("scrollWidth")&&numeric("clientWidth")&&c.scrollWidth-c.clientWidth>1)fail(c.id,"Horizontal overflow");
    }else if(c.kind==="collapsed"){
      if(numeric("height")&&Math.abs(c.height)>1)fail(c.id,"Collapsed content reserves space");
    }else if(c.kind==="baseline-gap"){
      if(numeric("actual")&&numeric("baseline")&&numeric("tolerance")){
        if(!c.baselineAccepted||!c.baselineLocator)block(c.id,"No explicitly accepted measured baseline");
        else if(Math.abs(c.actual-c.baseline)>c.tolerance)fail(c.id,"Gap changed outside baseline tolerance; review named exception");
      }
    }else if(c.kind==="boolean"){
      if(typeof c.observed!=="boolean")block(c.id,"Missing actual observation");
      else if(!c.observed)fail(c.id,c.message||"Required geometry/state condition failed");
    }else block(c.id,"Unknown check kind");
    observations.push(c.id);
  }
  for(const id of required)if(!seen.has(id))block(id,"Required check missing");
  return {status:failures.length?"FAIL":blocked.length?"BLOCKED":"MECHANICAL_PASS_ONLY",failures,blocked,observations};
}
