
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    yield* a2;
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0[Symbol.iterator] = f0;
FuzzerInjectionPoint(6);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(7);
let v7;
FuzzerInjectionPoint(8);
try { v7 = v6.next(Symbol); } catch (e) {}
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v6, v6, v7);
FuzzerInjectionPoint(11);