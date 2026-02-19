
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Array.localeMatcher = f0;
FuzzerInjectionPoint(5);
const v8 = constructor().Intl.v8BreakIterator;
FuzzerInjectionPoint(6);
try { v8(-2, Array); } catch (e) {}
FuzzerInjectionPoint(7);