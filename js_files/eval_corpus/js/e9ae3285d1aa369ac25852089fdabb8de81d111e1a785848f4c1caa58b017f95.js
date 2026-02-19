
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("55855").repeat(Math.acosh(a1));
FuzzerInjectionPoint(3);
    return "55855";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    const v11 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(7);
    v11.reduceRight(f0);
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7(f0, f7, f0);
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);