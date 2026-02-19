
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = Number(Number); } catch (e) {}
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        return v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
    const v13 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(11);
    v13.reduceRight(f0);
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f9();
FuzzerInjectionPoint(15);
const v16 = f9(v15, v15, v15);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
f9(f0, v16, f0);
FuzzerInjectionPoint(18);