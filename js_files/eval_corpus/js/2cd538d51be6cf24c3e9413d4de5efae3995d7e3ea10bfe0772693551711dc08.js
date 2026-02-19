
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
v3 | v3;
FuzzerInjectionPoint(3);
const v5 = new Int8Array(662);
FuzzerInjectionPoint(4);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(5);
const t4 = v7.constructor;
FuzzerInjectionPoint(6);
new t4(v5);
FuzzerInjectionPoint(7);