
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v4 = v3[58];
FuzzerInjectionPoint(4);
    v4 << v4;
FuzzerInjectionPoint(5);
    const v8 = new Uint16Array(6);
FuzzerInjectionPoint(6);
    v8[1] = v8;
FuzzerInjectionPoint(7);
    const v9 = v8[3];
FuzzerInjectionPoint(8);
    v9 - v9;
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