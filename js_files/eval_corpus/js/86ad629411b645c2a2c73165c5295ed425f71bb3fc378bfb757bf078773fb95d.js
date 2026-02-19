
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(1, { maxByteLength: 7 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(3);
v7.includes(1024);
FuzzerInjectionPoint(4);