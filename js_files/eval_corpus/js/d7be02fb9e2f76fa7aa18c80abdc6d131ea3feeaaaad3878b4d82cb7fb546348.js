
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    yield* "7";
FuzzerInjectionPoint(6);
    yield* F1;
FuzzerInjectionPoint(7);
    return F1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f3(f3, f3, F1);
FuzzerInjectionPoint(10);
const v8 = f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3("7", v7, v8);
FuzzerInjectionPoint(13);