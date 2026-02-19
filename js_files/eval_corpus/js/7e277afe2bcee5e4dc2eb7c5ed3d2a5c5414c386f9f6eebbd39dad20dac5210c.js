
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v11 = new Uint16Array(v4);
FuzzerInjectionPoint(7);
    Symbol.name;
FuzzerInjectionPoint(8);
    v11[Symbol.isConcatSpreadable] = 12;
FuzzerInjectionPoint(9);
    const v15 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(10);
    try { v15.reduceRight(v4); } catch (e) {}
FuzzerInjectionPoint(11);
    let {...v17} = v4;
FuzzerInjectionPoint(12);
    let v18 = v17.c;
FuzzerInjectionPoint(13);
    v18++;
FuzzerInjectionPoint(14);
    return v4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(f5(), f0, f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);