
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v3 = 6;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    const v6 = Math.cbrt(v3 / v3);
FuzzerInjectionPoint(5);
    v6 - v6;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);