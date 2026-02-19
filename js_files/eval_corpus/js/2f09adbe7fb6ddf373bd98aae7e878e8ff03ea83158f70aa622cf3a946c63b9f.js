
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = { __proto__: f0 };
FuzzerInjectionPoint(5);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(9);
const v11 = v10(v10, v10);
FuzzerInjectionPoint(10);
try { v11.formatRangeToParts(f2, v1); } catch (e) {}
FuzzerInjectionPoint(11);