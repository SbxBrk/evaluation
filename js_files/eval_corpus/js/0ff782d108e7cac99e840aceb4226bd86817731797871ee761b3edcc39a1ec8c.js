
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    yield* a2;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
try { v5.next(); } catch (e) {}
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);