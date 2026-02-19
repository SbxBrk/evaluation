
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol[Symbol.species] = Symbol;
FuzzerInjectionPoint(2);
const v2 = [Symbol,Symbol,Symbol];
FuzzerInjectionPoint(3);
v2.constructor = Symbol;
FuzzerInjectionPoint(4);
try { v2.concat(); } catch (e) {}
FuzzerInjectionPoint(5);