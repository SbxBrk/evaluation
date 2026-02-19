
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = a5.name.concat();
FuzzerInjectionPoint(3);
    class C8 {

    }
FuzzerInjectionPoint(5);
    try { C8.apply(Array, v7); } catch (e) {}
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f2(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(9);
f2(v10, v10, v10);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(Float32Array, Float32Array, v10);