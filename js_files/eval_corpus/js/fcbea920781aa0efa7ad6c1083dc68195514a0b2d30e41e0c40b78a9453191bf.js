
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    Math.expm1(Math);
FuzzerInjectionPoint(5);
    const v14 = [1.0,-2.0,3.0,6.3595040005971555,-1000000.0,0.27451582260192675,-1000000.0,-4.7121362622172316e+306,-1000000.0];
FuzzerInjectionPoint(6);
    try { v14.every(); } catch (e) {}
FuzzerInjectionPoint(7);
    return 16n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(10);
    const v22 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f9);
FuzzerInjectionPoint(11);
    v22 << v22;
FuzzerInjectionPoint(12);
    return a20;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v24 = f17(f17, f9, f9);
FuzzerInjectionPoint(15);
const v25 = f17(v24, v24, f9);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(17);
f17(f9, f17, v25);
FuzzerInjectionPoint(18);