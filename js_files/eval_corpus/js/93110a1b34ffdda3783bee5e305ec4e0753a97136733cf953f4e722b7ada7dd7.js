
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(2);
FuzzerInjectionPoint(2);
const v4 = this.Float16Array;
FuzzerInjectionPoint(3);
try { v4.from(v2); } catch (e) {}
FuzzerInjectionPoint(4);