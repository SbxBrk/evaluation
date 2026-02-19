
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v8 = new Float64Array(a3);
FuzzerInjectionPoint(3);
    v8.__proto__ = Uint32Array;
FuzzerInjectionPoint(4);
    return -2 instanceof Int32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2(Int32Array, Int32Array, -2), f2, Int32Array);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);