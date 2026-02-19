
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,-1.3665175526696902e+307];
FuzzerInjectionPoint(2);
const v2 = new Uint32Array(v0);
FuzzerInjectionPoint(3);
const v4 = new Int8Array(v0);
FuzzerInjectionPoint(4);
const v6 = [];
FuzzerInjectionPoint(5);
Reflect.apply(v2.sort, v4, v6);
FuzzerInjectionPoint(6);