
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [13,13,13,13,13];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v9 = Math.asin(a4);
FuzzerInjectionPoint(4);
    a5 | 0.030284820621871544;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = -41461;
FuzzerInjectionPoint(7);
    t0(v9);
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    let v12 = WebAssembly.JSTag;
FuzzerInjectionPoint(10);
    return 0.030284820621871544;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(13, v1);
FuzzerInjectionPoint(13);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f3);
FuzzerInjectionPoint(15);
    return a16;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f14(-41461, f3, f14);
FuzzerInjectionPoint(18);
f14(v1, v1, f14);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(20);
f14(v1, -41461, f14);
FuzzerInjectionPoint(21);