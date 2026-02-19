
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.0,-Infinity];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = 16n >> 16n;
FuzzerInjectionPoint(4);
    v5 & v5;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    const v11 = v0.reduceRight(f1);
FuzzerInjectionPoint(9);
    v11 + v11;
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f7();
FuzzerInjectionPoint(13);
const v14 = f7(v13, v13, f1);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(15);
f7(v13, v14, v13);
FuzzerInjectionPoint(16);