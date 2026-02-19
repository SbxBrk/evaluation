
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2.bind(a2, Float64Array);
FuzzerInjectionPoint(3);
    typeof a2 === "boolean";
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1(Float64Array, Float64Array, Float64Array));
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(Float64Array);
FuzzerInjectionPoint(9);