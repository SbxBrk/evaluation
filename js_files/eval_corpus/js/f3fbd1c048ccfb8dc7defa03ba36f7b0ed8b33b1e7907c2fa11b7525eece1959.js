
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [23038];
FuzzerInjectionPoint(2);
let v3 = 1;
FuzzerInjectionPoint(3);
v3++;
FuzzerInjectionPoint(4);
v0.length = v3;
FuzzerInjectionPoint(5);
const v5 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(6);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(7);
v7.set(v0);
FuzzerInjectionPoint(8);