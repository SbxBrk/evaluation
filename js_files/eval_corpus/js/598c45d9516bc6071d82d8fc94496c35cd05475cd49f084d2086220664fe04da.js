
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        Symbol["p" + v2] = v2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = Symbol.asyncIterator;
FuzzerInjectionPoint(6);
    v5[v5];
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);