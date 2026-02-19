
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[]];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const t2 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(4);
    const v8 = new t2(a3);
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2(v1); } catch (e) {}
FuzzerInjectionPoint(8);