
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        function f5(a6) {
FuzzerInjectionPoint(4);
            this.console.trace(f0, "stringify", f0);
FuzzerInjectionPoint(5);
            return f0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f5("stringify");
FuzzerInjectionPoint(8);
        return "stringify";
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3.valueOf = f3;
FuzzerInjectionPoint(11);
    return f3().slice(f3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
    return ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v19 = f13();
FuzzerInjectionPoint(17);
const v20 = f13(f0, f13, v19);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(19);
f13(f0, v20, v19);
FuzzerInjectionPoint(20);