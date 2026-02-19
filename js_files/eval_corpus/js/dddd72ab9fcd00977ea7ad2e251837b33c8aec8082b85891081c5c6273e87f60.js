
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array("5EHo", "5EHo", "5EHo");
FuzzerInjectionPoint(2);
const t1 = v2.constructor;
FuzzerInjectionPoint(3);
new t1("5EHo");
FuzzerInjectionPoint(4);