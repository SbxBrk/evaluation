
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
Symbol[Symbol.species] = Uint8Array;
FuzzerInjectionPoint(3);
const v6 = new Float32Array(11);
FuzzerInjectionPoint(4);
v6[10] = v1;
FuzzerInjectionPoint(5);
v6.constructor = Symbol;
FuzzerInjectionPoint(6);
v6.slice();
FuzzerInjectionPoint(7);