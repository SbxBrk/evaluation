
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v5 = Float64Array.byteLength;
FuzzerInjectionPoint(4);
    const v8 = v4[Symbol.match];
FuzzerInjectionPoint(5);
    const v9 = new Int32Array(v8, v8, v5);
FuzzerInjectionPoint(6);
    v9.at();
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(f2());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);