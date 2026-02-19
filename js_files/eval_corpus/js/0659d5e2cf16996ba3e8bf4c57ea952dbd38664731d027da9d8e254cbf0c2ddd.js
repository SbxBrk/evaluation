
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
class C6 extends t0().constructor {

}
FuzzerInjectionPoint(4);
new C6();