
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4(v10, v10, f4);
FuzzerInjectionPoint(12);