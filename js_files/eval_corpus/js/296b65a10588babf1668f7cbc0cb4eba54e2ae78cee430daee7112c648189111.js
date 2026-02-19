
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1, { maxByteLength: 7 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
const v7 = v6.constructor;
FuzzerInjectionPoint(4);
new v7(v6);
FuzzerInjectionPoint(5);
new v7(v6);
FuzzerInjectionPoint(6);