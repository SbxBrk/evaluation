
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v5 = new Int16Array(7);
FuzzerInjectionPoint(3);
    const v7 = v5[6] && Uint32Array;
FuzzerInjectionPoint(4);
    v7 / v7;
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0);
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);