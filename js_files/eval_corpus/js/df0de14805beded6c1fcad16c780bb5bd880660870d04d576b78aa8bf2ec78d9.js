
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 21;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(v2);
FuzzerInjectionPoint(4);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(5);
v6.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(6);
v6.slice();
FuzzerInjectionPoint(7);