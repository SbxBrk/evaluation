
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ([-2147483649,341926594,5]).flat();
FuzzerInjectionPoint(3);
    v2[1];
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    v2[1];
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
(1e-15).toFixed();
FuzzerInjectionPoint(13);