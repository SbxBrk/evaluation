
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    v3.f = v3;
FuzzerInjectionPoint(4);
    v3.f = "symbol";
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1("symbol"));
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);