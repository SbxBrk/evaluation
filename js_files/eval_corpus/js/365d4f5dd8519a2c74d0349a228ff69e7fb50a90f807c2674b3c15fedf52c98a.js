
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0,v0];
FuzzerInjectionPoint(3);
const v3 = [Reflect,Reflect,Reflect,Reflect,Reflect];
FuzzerInjectionPoint(4);
Reflect.apply(v1.pop, v0, v3);
FuzzerInjectionPoint(5);