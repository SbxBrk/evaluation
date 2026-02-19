
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 257;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
const v4 = new ArrayBuffer(v2);
FuzzerInjectionPoint(4);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(5);
const v7 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(6);
v7.set(v6);
FuzzerInjectionPoint(7);