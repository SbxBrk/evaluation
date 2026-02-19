
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("isNaN").link().substr(a1);
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(7);
    return f6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6(f6, f0, f0);
FuzzerInjectionPoint(10);
const v13 = f6();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(12);
f6(v13, f6, f0);
FuzzerInjectionPoint(13);