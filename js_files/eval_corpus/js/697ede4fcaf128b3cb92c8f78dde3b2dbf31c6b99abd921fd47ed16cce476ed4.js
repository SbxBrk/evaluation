
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[-65535,-65536,15,-4096,-9223372036854775808,1073741823,-39861,8,-50702,39914]];

const v2 = { __proto__: v1 };

const t2 = this.Float16Array;

const v5 = new t2(v2);

v5.reverse(v5);