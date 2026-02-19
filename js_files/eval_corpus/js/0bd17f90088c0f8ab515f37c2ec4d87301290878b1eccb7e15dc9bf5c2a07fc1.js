
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Array(f0);
FuzzerInjectionPoint(3);
    const v5 = new Float32Array(129);
FuzzerInjectionPoint(4);
    Array.prototype;
FuzzerInjectionPoint(5);
    v5[58];
FuzzerInjectionPoint(6);
    const v10 = new Uint16Array(6);
FuzzerInjectionPoint(7);
    v10[3];
FuzzerInjectionPoint(8);
    return Uint16Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);