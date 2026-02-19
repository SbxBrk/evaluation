
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65535,-65536,15,-4096,-9223372036854775808,1073741823,-39861,8,-50702,39914];

const v1 = { __proto__: v0 };

const t2 = this.Float16Array;

const v4 = new t2(v1);

new Uint16Array(v4);