
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v7 = v6[58];
FuzzerInjectionPoint(4);
    v7 + v7;
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);