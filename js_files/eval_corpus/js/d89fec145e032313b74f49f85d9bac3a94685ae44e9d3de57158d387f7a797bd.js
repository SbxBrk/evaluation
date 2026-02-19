
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Math.log10(Math);
FuzzerInjectionPoint(3);
    let v5 = 16n;
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
    const v7 = v5 % v5;
FuzzerInjectionPoint(6);
    v7 + v7;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
    const v14 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(11);
    v14 >> v14;
FuzzerInjectionPoint(12);
    return a12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f9(f9, f9, f9);
FuzzerInjectionPoint(15);
f9(v16, v16, v16);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
f9(v16, v16, v16);
FuzzerInjectionPoint(18);