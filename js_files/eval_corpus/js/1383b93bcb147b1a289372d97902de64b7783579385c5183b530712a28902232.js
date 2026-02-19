
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Realm;
FuzzerInjectionPoint(3);
try { v2.switch(constructor, v1, v2, v2, v2); } catch (e) {}
FuzzerInjectionPoint(4);