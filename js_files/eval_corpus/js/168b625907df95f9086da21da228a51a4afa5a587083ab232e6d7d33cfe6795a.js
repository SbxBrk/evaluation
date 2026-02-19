
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v8 = 2.2250738585072014e-308 >= 16n ? 2.2250738585072014e-308 : -1.7976931348623157e+308;
FuzzerInjectionPoint(3);
    v8[4] = v8;
FuzzerInjectionPoint(4);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
        new Int8Array(a11);
FuzzerInjectionPoint(6);
        const v15 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(7);
        try { v15.reduceRight(f9); } catch (e) {}
FuzzerInjectionPoint(8);
        return -1.7976931348623157e+308;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9();
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v18 = f2(-1.7976931348623157e+308, -1.7976931348623157e+308, -1.7976931348623157e+308);
FuzzerInjectionPoint(14);
const v19 = f2(-1.7976931348623157e+308, -1.7976931348623157e+308, v18);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(v19, f2, v18);
FuzzerInjectionPoint(17);