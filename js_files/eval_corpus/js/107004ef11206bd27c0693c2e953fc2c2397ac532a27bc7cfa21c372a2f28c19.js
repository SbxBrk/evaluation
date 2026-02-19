
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 21323;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return v0 & !a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    ([2.2250738585072014e-308,-0.0,1.0,-4.0,83337.72834585351,-5.094763355181964,-1e-15,-1.7976931348623157e+308,-2.220446049250313e-16]).reduceRight(f2, v1);
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7(v1, v1, f2);
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);