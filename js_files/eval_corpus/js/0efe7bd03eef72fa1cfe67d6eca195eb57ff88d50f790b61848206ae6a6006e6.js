
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        return { __proto__: a4, ...a4 };
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3(f3);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(10);
    return f8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8(f8, f8, f8());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);