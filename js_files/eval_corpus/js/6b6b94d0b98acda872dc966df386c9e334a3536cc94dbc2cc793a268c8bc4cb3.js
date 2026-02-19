
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("9223372036854775807").fontcolor;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a3--;
FuzzerInjectionPoint(4);
    v5 >>> v5;
FuzzerInjectionPoint(5);
    Array.d = v5;
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f2);
FuzzerInjectionPoint(10);
    return a11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8(f2, f2, f8);
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);