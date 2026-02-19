
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    yield* a3;
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1[Symbol.iterator] = -2.2019803453258997e+307;
FuzzerInjectionPoint(6);
const v7 = f1(f1, f1);
FuzzerInjectionPoint(7);
try { v7.next(); } catch (e) {}
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);