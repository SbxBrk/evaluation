
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return `4294967295${647512162n}1073741824${647512162n}-1213816961`;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(6);
    return f5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(f5(), f5, f5);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);