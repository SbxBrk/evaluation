
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = Symbol.name;
FuzzerInjectionPoint(4);
        v6.substring(v6);
FuzzerInjectionPoint(5);
        ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).every(Symbol);
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = f1();
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    f1(v10, f1, f1);
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);