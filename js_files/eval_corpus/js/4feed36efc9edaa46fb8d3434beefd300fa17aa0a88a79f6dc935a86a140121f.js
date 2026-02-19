
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a3.d = a3;
FuzzerInjectionPoint(3);
    class C5 extends a4 {

    }
FuzzerInjectionPoint(5);
    C5.d;
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(9);
f1(v7, v7, v7);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(Float32Array, Float32Array, v7);