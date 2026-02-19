
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(789.7994955085387);
FuzzerInjectionPoint(4);