
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f0();
FuzzerInjectionPoint(5);
const v7 = f0(v6, v6, f0);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v7, v6, v7);
FuzzerInjectionPoint(8);