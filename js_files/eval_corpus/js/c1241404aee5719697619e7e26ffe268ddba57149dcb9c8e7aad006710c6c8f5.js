
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Symbol.name.valueOf();
FuzzerInjectionPoint(3);
    [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0] + v6;
FuzzerInjectionPoint(4);
    return Symbol;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0();
FuzzerInjectionPoint(7);
const v10 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v9, v10, f0);
FuzzerInjectionPoint(10);