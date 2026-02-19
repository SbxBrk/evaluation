
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740991;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return Number.isInteger(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7(v0, v1, f2);
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);