
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[103] = 2.2250738585072014e-308;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(491, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);