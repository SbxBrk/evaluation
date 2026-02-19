
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v8 = v7[58];
FuzzerInjectionPoint(4);
    const v9 = new Uint16Array(a4);
FuzzerInjectionPoint(5);
    v9[1] = v9;
FuzzerInjectionPoint(6);
    Math.sign(v8);
FuzzerInjectionPoint(7);
    return Math;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(Uint16Array, f1(f1, Uint16Array, f1), f1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1, Uint16Array, f1);
FuzzerInjectionPoint(12);