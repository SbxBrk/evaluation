
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = Symbol();
FuzzerInjectionPoint(3);
    const v3 = Symbol(f1);
FuzzerInjectionPoint(4);
    v2 == v3;
FuzzerInjectionPoint(5);
    typeof v3;
FuzzerInjectionPoint(6);
    return Symbol;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);