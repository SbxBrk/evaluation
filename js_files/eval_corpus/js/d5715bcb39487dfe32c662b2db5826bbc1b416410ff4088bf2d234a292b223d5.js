
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3654];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(3);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(4);
try { v7.set(v0); } catch (e) {}
FuzzerInjectionPoint(5);