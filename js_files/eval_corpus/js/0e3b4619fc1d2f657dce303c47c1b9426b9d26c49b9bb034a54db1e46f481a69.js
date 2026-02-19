
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.sqrt(a2);
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = 268435440;
FuzzerInjectionPoint(5);
    t0(v5);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
    ([6.875892427153758e+307,1000000000.0,-1.0,-1.0,-2.882791949480686e+307]).reduceRight(f1);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);