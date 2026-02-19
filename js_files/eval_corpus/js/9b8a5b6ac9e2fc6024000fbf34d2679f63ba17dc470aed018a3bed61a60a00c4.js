
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 9;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = new Float32Array(Float64Array);
FuzzerInjectionPoint(4);
    v5[1];
FuzzerInjectionPoint(5);
    v2 = -9007199254740991;
FuzzerInjectionPoint(6);
    v5[1];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);