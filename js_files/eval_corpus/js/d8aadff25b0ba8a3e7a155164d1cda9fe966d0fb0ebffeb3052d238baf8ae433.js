
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = ("-8").charAt(16);
FuzzerInjectionPoint(3);
    v6.startsWith(v6);
FuzzerInjectionPoint(4);
    return "-8";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f2();
FuzzerInjectionPoint(7);
f2(v8, "-8", v8);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2("-8", "-8", "-8");
FuzzerInjectionPoint(10);