
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2.localeMatcher = C1;
FuzzerInjectionPoint(7);
const v10 = constructor().Intl.v8BreakIterator;
FuzzerInjectionPoint(8);
try { v10.supportedLocalesOf(536870888n, f2); } catch (e) {}