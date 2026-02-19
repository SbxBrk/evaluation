
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4263, { maxByteLength: 536870887 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
const v7 = v6.join(v6);
FuzzerInjectionPoint(4);
try { v7.match(v7); } catch (e) {}
FuzzerInjectionPoint(5);