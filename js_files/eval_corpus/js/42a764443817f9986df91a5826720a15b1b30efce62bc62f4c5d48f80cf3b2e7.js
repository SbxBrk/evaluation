
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[126] = 2.220446049250313e-16;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(4);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(5);
v7.set(v2);
FuzzerInjectionPoint(6);