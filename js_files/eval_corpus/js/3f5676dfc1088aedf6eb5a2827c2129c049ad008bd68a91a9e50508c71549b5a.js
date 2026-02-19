
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = 16n >> 16n;
FuzzerInjectionPoint(3);
    v4 >> v4;
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v11 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(8);
    v11 === v11;
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f6(f6);
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);