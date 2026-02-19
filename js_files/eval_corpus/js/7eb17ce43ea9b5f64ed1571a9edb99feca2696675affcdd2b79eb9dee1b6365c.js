
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.Collator();
FuzzerInjectionPoint(3);
v2.compare(v2, v2, v2, v1, v2);
FuzzerInjectionPoint(4);
v2.compare();
FuzzerInjectionPoint(5);