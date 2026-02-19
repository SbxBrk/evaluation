
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v8 = v7[58];
FuzzerInjectionPoint(4);
    new Uint16Array(a2);
FuzzerInjectionPoint(5);
    const v11 = Math.sign(v8);
FuzzerInjectionPoint(6);
    v11 | v11;
FuzzerInjectionPoint(7);
    return Uint16Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1, f1, Uint16Array);
FuzzerInjectionPoint(10);
f1(f1, f1, Uint16Array);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);