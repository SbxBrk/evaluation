
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try { new Array(a2); } catch (e) {}
FuzzerInjectionPoint(3);
    return 16n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    const v11 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(7);
    v11 << v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(12);
f6(f0, v13, f0);
FuzzerInjectionPoint(13);