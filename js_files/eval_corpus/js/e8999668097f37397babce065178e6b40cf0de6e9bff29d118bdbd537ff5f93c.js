
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.replace;
FuzzerInjectionPoint(2);
const v2 = [v1,v1];
FuzzerInjectionPoint(3);
const t2 = constructor().WeakRef;
FuzzerInjectionPoint(4);
const v6 = new t2(v2);
FuzzerInjectionPoint(5);
const t4 = v6.constructor;
FuzzerInjectionPoint(6);
new t4(v1);
FuzzerInjectionPoint(7);