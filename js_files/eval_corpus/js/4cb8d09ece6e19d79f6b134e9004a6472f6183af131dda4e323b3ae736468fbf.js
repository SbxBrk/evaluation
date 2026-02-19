
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 8;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    a6 <<= a6;
FuzzerInjectionPoint(9);
    const t8 = 8;
FuzzerInjectionPoint(10);
    t8[Symbol] = a6;
FuzzerInjectionPoint(11);
    new Int8Array(a7);
FuzzerInjectionPoint(12);
    const v12 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(13);
    try { v12.reduceRight(f5); } catch (e) {}
FuzzerInjectionPoint(14);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(15);
        a7?.b;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return a6;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5(f1, f2);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(8, f1, f5);
FuzzerInjectionPoint(22);