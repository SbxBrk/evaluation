
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const t2 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
const v5 = t2();
FuzzerInjectionPoint(5);
try { v5.formatRange(C0); } catch (e) {}