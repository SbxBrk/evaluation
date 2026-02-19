
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        Symbol.name.endsWith(a8);
FuzzerInjectionPoint(7);
        ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).at(F0);
FuzzerInjectionPoint(8);
        return a4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = f5(a3, a4, f5());
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    f5(v15, F0, a4);
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
const v18 = f2();
FuzzerInjectionPoint(17);
f2(v18, v18);
FuzzerInjectionPoint(18);