
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(6);
    v8 + v8;
FuzzerInjectionPoint(7);
    class C11 extends Date {

    }
FuzzerInjectionPoint(9);
    const v12 = new C11();
FuzzerInjectionPoint(10);
    return v12.getHours();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f3, f3, f0);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();