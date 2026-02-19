
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = new a2(); } catch (e) {}
FuzzerInjectionPoint(4);
    v5[2] = v5;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1(Float32Array, Float32Array));
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(Float32Array);
FuzzerInjectionPoint(10);