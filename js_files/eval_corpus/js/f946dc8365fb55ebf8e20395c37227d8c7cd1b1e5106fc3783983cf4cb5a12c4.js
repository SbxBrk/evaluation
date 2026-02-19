
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 16n;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    v3 - v3;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    const v11 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(9);
    return v11 + v11;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f6(f6, f6, f0);
FuzzerInjectionPoint(12);
const v14 = f6(v13, f0, v13);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(v14, f6, v13);
FuzzerInjectionPoint(15);