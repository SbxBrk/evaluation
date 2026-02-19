
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(4);
const v8 = new v2(v7);
FuzzerInjectionPoint(5);
const v11 = new Uint8ClampedArray(491);
FuzzerInjectionPoint(6);
v8.set(v11);
FuzzerInjectionPoint(7);