
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = ("885452658").toLowerCase;
FuzzerInjectionPoint(3);
    try { v7.apply("K2af", 80); } catch (e) {}
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f3("K2af", 80, "K2af");
FuzzerInjectionPoint(7);
f3("885452658", 80, v9);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v9, "K2af", f3);
FuzzerInjectionPoint(10);