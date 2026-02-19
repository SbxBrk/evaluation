
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7546772352638905,0.0,0.057569852149936485,1e-15,-1000.0,972.9678096414693,2.2250738585072014e-308,1.0,-1000.0];

const v4 = Array(122);

const v5 = { ...v0, __proto__: v4 };

v5.push(-6);

const t3 = this.Float16Array;

const v9 = new t3(v5);

v9.toSorted();