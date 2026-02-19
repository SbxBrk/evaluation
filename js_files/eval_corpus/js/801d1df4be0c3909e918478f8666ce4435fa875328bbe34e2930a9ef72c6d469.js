
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    `Tjn${-2053101372}setMonth`;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    f0(f0(a10, a10, a8), a9, a10);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7(f7, f7(Float32Array, Float32Array), f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(9);
f7();
FuzzerInjectionPoint(10);