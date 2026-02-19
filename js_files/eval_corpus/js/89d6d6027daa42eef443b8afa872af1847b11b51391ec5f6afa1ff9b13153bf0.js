
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = (a8, a9) => {
FuzzerInjectionPoint(2);
    return a8;
FuzzerInjectionPoint(3);
};
FuzzerInjectionPoint(4);
function f14(a15, a16) {
FuzzerInjectionPoint(5);
    eval();
FuzzerInjectionPoint(6);
    Math.abs(53138);
FuzzerInjectionPoint(7);
    return Float64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f14(129, f14());
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(11);
f14(-30187, v7);
FuzzerInjectionPoint(12);