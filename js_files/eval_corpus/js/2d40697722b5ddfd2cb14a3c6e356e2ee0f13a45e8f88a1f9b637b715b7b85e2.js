
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = Infinity | Infinity;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = 16n >> 16n;
FuzzerInjectionPoint(4);
    v6 + v6;
FuzzerInjectionPoint(5);
    v1++;
FuzzerInjectionPoint(6);
    v6 === v6;
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
    const v14 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(11);
    v14.reduceRight(f2);
FuzzerInjectionPoint(12);
    return v14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f10();
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(17);
f10();
FuzzerInjectionPoint(18);