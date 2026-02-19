
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    yield* "7";
FuzzerInjectionPoint(6);
    yield* F2;
FuzzerInjectionPoint(7);
    yield* 11;
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4().next(F2);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);