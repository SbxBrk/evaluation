
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];
FuzzerInjectionPoint(2);
function* f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = Symbol.dispose;
FuzzerInjectionPoint(4);
    yield* v0;
FuzzerInjectionPoint(5);
    return v6 == v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = v0.splice(...f1());
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v9, v9, v9);
FuzzerInjectionPoint(10);