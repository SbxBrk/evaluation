
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(Int32Array);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    const v6 = v2.byteLength;
FuzzerInjectionPoint(5);
    536870912 > -1422665183n;
FuzzerInjectionPoint(6);
    const v10 = new Int32Array(v5, v5, v6);
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(f3);
FuzzerInjectionPoint(13);