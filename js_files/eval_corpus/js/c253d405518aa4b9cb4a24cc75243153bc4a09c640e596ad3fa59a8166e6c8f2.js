
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-2147483649,341926594,5];
FuzzerInjectionPoint(3);
    const v2 = v1.flat(v1);
FuzzerInjectionPoint(4);
    v2[1];
FuzzerInjectionPoint(5);
    const v4 = {};
FuzzerInjectionPoint(6);
    v2[1];
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);