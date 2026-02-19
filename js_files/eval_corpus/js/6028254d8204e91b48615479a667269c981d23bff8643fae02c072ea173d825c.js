
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    Reflect.apply(Math.max, Math, v0);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(7);
    return a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8(v0, f8, f1);
FuzzerInjectionPoint(10);
f8();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);