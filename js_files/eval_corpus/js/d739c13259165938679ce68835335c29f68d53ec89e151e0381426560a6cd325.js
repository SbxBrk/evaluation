
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (const v7 in Int16Array) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return 1.7976931348623157e+308 >= Math.fround(a3);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v10, f0, v10);
FuzzerInjectionPoint(10);