
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol[Symbol.species] = Uint8Array;
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(3);
v5.constructor = Symbol;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);