
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    ("oK").localeCompare("reduceRight", v4);
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);