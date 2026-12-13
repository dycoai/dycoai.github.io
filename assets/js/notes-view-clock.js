/* Integrated reader accumulated visible viewing time, in milliseconds. */
globalThis.createNotesViewClock = function(threshold=60000){
 const totals=new Map();let lastTime=null,lastKey=null,lastEligible=false;
 return {
  update(now,key,eligible){
   if(lastTime!==null&&lastKey&&lastEligible)totals.set(lastKey,(totals.get(lastKey)||0)+Math.max(0,now-lastTime));
   lastTime=now;lastKey=key;lastEligible=eligible;
  },
  elapsed(key){return totals.get(key)||0;},
  viewed(key){return (totals.get(key)||0)>=threshold;}
 };
};
