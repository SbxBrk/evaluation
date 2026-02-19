
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 9;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = new Float32Array(Float64Array);
FuzzerInjectionPoint(4);
    v5[1];
FuzzerInjectionPoint(5);
    v1 = -9007199254740991;
FuzzerInjectionPoint(6);
    v5[1];
FuzzerInjectionPoint(7);
    return Float32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);