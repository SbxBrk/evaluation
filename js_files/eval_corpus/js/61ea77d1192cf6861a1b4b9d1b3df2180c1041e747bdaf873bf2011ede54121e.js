
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
class C6 extends v4.constructor {

}
FuzzerInjectionPoint(5);
new C6();