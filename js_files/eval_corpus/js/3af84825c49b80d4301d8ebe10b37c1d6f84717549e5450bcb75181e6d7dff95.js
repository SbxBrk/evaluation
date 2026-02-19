
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-322175176,631757995,-2,-4294967296,-4294967297,9007199254740992];
FuzzerInjectionPoint(2);
const v2 = Symbol.search;
FuzzerInjectionPoint(3);
const v4 = [Reflect,Reflect,Reflect];
FuzzerInjectionPoint(4);
Reflect.apply(v0.pop, v2, v4);
FuzzerInjectionPoint(5);