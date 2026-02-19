
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.atan2(a3, -4);
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = -41461;
FuzzerInjectionPoint(5);
    t0();
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
        return -4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(f2, v6);
FuzzerInjectionPoint(11);
    return -41461;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
    return ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f13();
FuzzerInjectionPoint(17);
f13();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(19);
f13();
FuzzerInjectionPoint(20);