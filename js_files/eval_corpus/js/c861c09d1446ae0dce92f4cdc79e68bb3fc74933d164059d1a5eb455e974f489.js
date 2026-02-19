
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -2136248276 - -2136248276;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    a4.toExponential(v1);
FuzzerInjectionPoint(4);
    return -2136248276;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2);
FuzzerInjectionPoint(7);