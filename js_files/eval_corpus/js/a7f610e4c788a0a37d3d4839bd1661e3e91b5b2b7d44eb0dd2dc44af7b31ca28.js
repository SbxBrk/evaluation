
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Math.toString(Math, Math);
FuzzerInjectionPoint(3);
    v2 <= v2[2];
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(9);
v6();
FuzzerInjectionPoint(10);