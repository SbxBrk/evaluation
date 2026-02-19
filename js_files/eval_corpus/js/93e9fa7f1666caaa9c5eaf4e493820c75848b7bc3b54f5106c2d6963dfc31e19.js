
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(172, { maxByteLength: 3756 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
v7.indexOf(-9223372036854775807);
FuzzerInjectionPoint(4);