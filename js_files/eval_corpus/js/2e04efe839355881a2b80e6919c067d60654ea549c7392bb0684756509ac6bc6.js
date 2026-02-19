
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(174, { maxByteLength: 268435456 });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v5);
FuzzerInjectionPoint(3);
v7.includes(0.6870217991047517);
FuzzerInjectionPoint(4);