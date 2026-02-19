
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Float32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    const v8 = BigUint64Array >>> f2;
FuzzerInjectionPoint(7);
    const v10 = Math.min(v8, v8);
FuzzerInjectionPoint(8);
    v1[v10] = v10;
FuzzerInjectionPoint(9);
    return Float32Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);