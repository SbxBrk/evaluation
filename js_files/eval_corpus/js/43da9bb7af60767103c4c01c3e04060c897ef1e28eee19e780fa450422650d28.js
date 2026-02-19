
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    v2.c = v2;
FuzzerInjectionPoint(4);
    v2.c = v2;
FuzzerInjectionPoint(5);
    v2.h = v2;
FuzzerInjectionPoint(6);
    v2.c = v2;
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);