
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v8 = v7[58];
FuzzerInjectionPoint(4);
    new Uint16Array(v8);
FuzzerInjectionPoint(5);
    return Math.sign(v8) | a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(Uint16Array, f1, f1);
FuzzerInjectionPoint(8);
f1(f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);