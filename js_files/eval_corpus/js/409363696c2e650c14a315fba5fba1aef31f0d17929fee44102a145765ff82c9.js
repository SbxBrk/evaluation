
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2 - a2;
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        return a11(a9, a11);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f8(f8, f8, f0);
FuzzerInjectionPoint(10);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(11);
    Date.now();
FuzzerInjectionPoint(12);
    return a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(f0, f4, f4);
FuzzerInjectionPoint(15);
const v19 = f4(f0, f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(f4, f0, v19);
FuzzerInjectionPoint(18);