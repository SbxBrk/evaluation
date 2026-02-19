
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array();
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    Math.log2(v3[7]);
FuzzerInjectionPoint(5);
    return Math;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
new Float64Array();
FuzzerInjectionPoint(12);
function f15() {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f16(a17, a18) {
FuzzerInjectionPoint(15);
    return 0.0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f15.toString = f16;
FuzzerInjectionPoint(18);