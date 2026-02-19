
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = constructor().Intl;
FuzzerInjectionPoint(4);
const v5 = v4.DateTimeFormat;
FuzzerInjectionPoint(5);
const v6 = v5(v4, v5, constructor);
FuzzerInjectionPoint(6);
try { v6.formatRangeToParts(1000000.0, C1); } catch (e) {}