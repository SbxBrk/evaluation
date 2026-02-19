
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2147483649,1073741825,13476];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(3);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(4);
try { v7.set(v0); } catch (e) {}
FuzzerInjectionPoint(5);