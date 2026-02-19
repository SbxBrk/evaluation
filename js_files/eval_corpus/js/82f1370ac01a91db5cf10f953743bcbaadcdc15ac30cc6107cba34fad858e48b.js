
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -51685;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return 0.030284820621871544;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v10 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(7);
    return v0 /= v10 / v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(f5, f5, f1);
FuzzerInjectionPoint(10);
const v13 = f5();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(v13, v0, v13);
FuzzerInjectionPoint(13);