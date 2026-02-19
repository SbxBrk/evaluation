
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array);
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v4 = v1.byteLength;
FuzzerInjectionPoint(4);
    const v5 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        v5[v4] = v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2(Float64Array);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(f2);
FuzzerInjectionPoint(14);