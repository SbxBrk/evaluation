
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const t2 = constructor(-613.9576076982678, C1, constructor).Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
const v6 = t2(C1);
FuzzerInjectionPoint(5);
try { v6.formatRange(-613.9576076982678, C1); } catch (e) {}