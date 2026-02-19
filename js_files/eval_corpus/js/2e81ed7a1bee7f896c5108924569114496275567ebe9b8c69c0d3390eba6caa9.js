
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    new Int8Array(a6, a7);
FuzzerInjectionPoint(9);
    const v10 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(10);
    try { v10.reduceRight(f4); } catch (e) {}
FuzzerInjectionPoint(11);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(12);
        a6?.b;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f4(f0, f1);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4(f1, v13, v13);
FuzzerInjectionPoint(19);