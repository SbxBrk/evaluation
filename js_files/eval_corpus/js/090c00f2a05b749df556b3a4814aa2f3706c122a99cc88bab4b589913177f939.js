
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const t3 = constructor(constructor, 2040, C0).Intl.NumberFormat;
FuzzerInjectionPoint(5);
    return t3().formatRange(14, 2040);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C0.toString = f1;
FuzzerInjectionPoint(8);
try { JSON.parse(C0, C0); } catch (e) {}