
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = constructor(constructor);
FuzzerInjectionPoint(8);
v3.toString = f1;
FuzzerInjectionPoint(9);
const t8 = v3.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(10);
const v6 = new t8();
FuzzerInjectionPoint(11);
try { v6.formatToParts(v3); } catch (e) {}
FuzzerInjectionPoint(12);