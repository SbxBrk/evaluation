
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.cbrt(a2);
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = -41461;
FuzzerInjectionPoint(5);
    t0(v5);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(11);
    return -41461;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7(-41461, -41461, f1);
FuzzerInjectionPoint(14);
f7(-41461, f1, f7);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);