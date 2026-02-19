
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(3058, { maxByteLength: 3058 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
const t2 = v6.constructor;
FuzzerInjectionPoint(4);
new t2(v6);
FuzzerInjectionPoint(5);