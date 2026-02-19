
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0.name;
FuzzerInjectionPoint(5);
const v8 = constructor(constructor).Intl.v8BreakIterator;
FuzzerInjectionPoint(6);
try { v8.supportedLocalesOf(v4); } catch (e) {}
FuzzerInjectionPoint(7);