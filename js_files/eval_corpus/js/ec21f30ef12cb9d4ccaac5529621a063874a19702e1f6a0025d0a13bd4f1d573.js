
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -106873765n % -106873765n;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return v1 || v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f2();
FuzzerInjectionPoint(6);
const v7 = f2(v6, v6);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
f2(v7, v6);
FuzzerInjectionPoint(9);