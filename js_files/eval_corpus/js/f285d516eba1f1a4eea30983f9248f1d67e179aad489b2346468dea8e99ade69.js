
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Float32Array(Float64Array);
FuzzerInjectionPoint(3);
    let v4 = v3[1];
FuzzerInjectionPoint(4);
    Number.isNaN(Float32Array);
FuzzerInjectionPoint(5);
    v4--;
FuzzerInjectionPoint(6);
    return Float64Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);