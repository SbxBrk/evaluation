
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v7 = t0().formatRange(-1516696301, -1073741824);
FuzzerInjectionPoint(3);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v12 = f8.constructor;
FuzzerInjectionPoint(6);
try { v12(v7); } catch (e) {}
FuzzerInjectionPoint(7);