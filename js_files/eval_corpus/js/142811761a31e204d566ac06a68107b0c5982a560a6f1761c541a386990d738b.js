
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
    ([-559291.8639241392,5.0,-1000000.0]).reduceRight(f2, v1);
FuzzerInjectionPoint(8);
    return a10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f7();
FuzzerInjectionPoint(11);
const v14 = f7();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7(v14, v13, v0);
FuzzerInjectionPoint(14);