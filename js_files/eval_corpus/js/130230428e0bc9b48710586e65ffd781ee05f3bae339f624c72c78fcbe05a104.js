
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Qt8Jp+/dy;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    a2++;
FuzzerInjectionPoint(4);
    Number(v0);
FuzzerInjectionPoint(5);
    return Number.isInteger(a3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(9);
    return a11;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(14);
f8(f1, f1, f8);
FuzzerInjectionPoint(15);