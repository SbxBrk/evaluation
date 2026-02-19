
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Math.sin(9223372036854775807);
FuzzerInjectionPoint(3);
    v6 ^ v6;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0, f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);