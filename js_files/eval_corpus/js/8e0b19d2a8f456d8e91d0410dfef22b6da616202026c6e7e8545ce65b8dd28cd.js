
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5, 5.0);
FuzzerInjectionPoint(3);
const t2 = v7.constructor;
FuzzerInjectionPoint(4);
new t2(v7);
FuzzerInjectionPoint(5);