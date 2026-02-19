
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [60234,19912,9007199254740992,56343,1073741824,1073741825,-43360,-509997943,-64948];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(212);
FuzzerInjectionPoint(3);
const v7 = new BigUint64Array(v5, v1, 3);
FuzzerInjectionPoint(4);
v7.includes(36488n);
FuzzerInjectionPoint(5);