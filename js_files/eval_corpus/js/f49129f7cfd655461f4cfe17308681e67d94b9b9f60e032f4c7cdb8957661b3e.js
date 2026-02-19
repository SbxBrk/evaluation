
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-13304,-8,268435440,5];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return Symbol;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
const t5 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(7);
const v9 = t5(constructor);
FuzzerInjectionPoint(8);
try { v9.formatRangeToParts(3, v0); } catch (e) {}
FuzzerInjectionPoint(9);