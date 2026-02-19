
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    yield* a2 ?? a2;
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f0(f0, f0, f0);
FuzzerInjectionPoint(6);
try { v5.next(v5); } catch (e) {}
FuzzerInjectionPoint(7);