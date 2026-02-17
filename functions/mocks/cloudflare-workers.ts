export class DurableObject {
  state: any;
  ctx: any;
  env: any;
  constructor(state: any, env: any) {
    this.state = state;
    this.ctx = state; // Alias ctx to state for compatibility
    this.env = env;
  }
}
