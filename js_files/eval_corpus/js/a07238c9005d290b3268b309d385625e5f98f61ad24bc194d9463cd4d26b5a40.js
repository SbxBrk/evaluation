
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (const v5 in 3187) {
FuzzerInjectionPoint(3);
        yield 3187;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f1();
FuzzerInjectionPoint(8);
v7.next();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(3187, 3187, v7);
FuzzerInjectionPoint(11);