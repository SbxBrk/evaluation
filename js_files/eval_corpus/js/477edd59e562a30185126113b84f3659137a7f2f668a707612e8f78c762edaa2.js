
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    return ("-8").charAt(16).endsWith(a5);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2("-8", 16, "-8");
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2("-8", 16, "-8");
FuzzerInjectionPoint(8);