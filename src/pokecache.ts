export type CacheEntry<T> = {
    createdAt :number ;
    val: T ;

}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;
  
    constructor(intervalMs:number){
        this.#interval = intervalMs ;
        this.#startReapLoop();
    }
    add<T>(key:string, val:T) {
    const entry: CacheEntry<T> = {
      createdAt: Date.now(),
      val: val
    };
    this.#cache.set(key, entry);
  }

  get<T>(key:string){

    
    const entry = this.#cache.get(key) ;
    if (!entry) {
      return undefined;
    }

    return entry.val as T;
  }

  #reap(){
    const now = Date.now();
    for(const [key,entry] of this.#cache.entries()){
    if(entry.createdAt < now-this.#interval){
        this.#cache.delete(key) ;
    }
                         }
  }

  #startReapLoop(){
    this.#reapIntervalId = setInterval(()=>{
        this.#reap();
    },this.#interval);
  }

  stopReapLoop(){
    if (this.#reapIntervalId){
        clearInterval(this.#reapIntervalId) ;
        this.#reapIntervalId = undefined ;
    }
  }

}