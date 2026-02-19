
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.toString = f0;
FuzzerInjectionPoint(5);
const t4 = constructor(constructor).Intl.Collator;
FuzzerInjectionPoint(6);
const v10 = t4(Int16Array);
FuzzerInjectionPoint(7);
try { v10.compare(Int16Array); } catch (e) {}
FuzzerInjectionPoint(8);