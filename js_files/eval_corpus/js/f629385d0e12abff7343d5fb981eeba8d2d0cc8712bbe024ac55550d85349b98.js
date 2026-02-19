
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(2);
let v3 = 0;
FuzzerInjectionPoint(3);
v3++;
FuzzerInjectionPoint(4);
const v5 = new SharedArrayBuffer(v3, v2);
FuzzerInjectionPoint(5);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(6);
v7.reverse();
FuzzerInjectionPoint(7);