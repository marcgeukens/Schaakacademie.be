// Chess Mahal werkt zonder accounts: er gaat niets naar een server.
export class Cloud{constructor(){this.session=null}store(){}request(){return Promise.reject(Error("geen account"))}}
