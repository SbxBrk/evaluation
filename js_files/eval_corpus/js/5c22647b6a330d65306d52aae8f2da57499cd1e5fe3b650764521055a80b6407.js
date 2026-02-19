
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65535,5,7,9,20297];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(127, { maxByteLength: 512 });
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);