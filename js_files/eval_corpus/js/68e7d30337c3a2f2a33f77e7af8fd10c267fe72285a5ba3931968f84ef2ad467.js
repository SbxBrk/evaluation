
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ([1.0,-2.0,3.0,6.3595040005971555,-1000000.0,0.27451582260192675,-1000000.0,-4.7121362622172316e+306,-1000000.0]).sort(Array);
FuzzerInjectionPoint(3);
    return 16n >> 16n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(7);
    return a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v15 = f8(f8, f8(), f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(11);
f8(f8, f0, v15);
FuzzerInjectionPoint(12);