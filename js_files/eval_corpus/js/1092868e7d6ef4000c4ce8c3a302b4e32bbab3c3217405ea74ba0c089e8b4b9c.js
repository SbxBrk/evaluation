
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(41, { maxByteLength: 3270 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v6);
FuzzerInjectionPoint(3);
v7.fill(-9223372036854775808);
FuzzerInjectionPoint(4);