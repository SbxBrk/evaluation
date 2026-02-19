
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        a5 - a5;
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
            a14();
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f11(f11, f11, f3);
FuzzerInjectionPoint(12);
        ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f3);
FuzzerInjectionPoint(13);
        Date.now();
FuzzerInjectionPoint(14);
        return f3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f7(f7(), f0, f7);
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
class C24 {

    constructor(a26, a27) {
FuzzerInjectionPoint(22);
        this.e();
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
        f0();
FuzzerInjectionPoint(25);
    }

    e = f0;

}
FuzzerInjectionPoint(28);
new C24(C24, C24);