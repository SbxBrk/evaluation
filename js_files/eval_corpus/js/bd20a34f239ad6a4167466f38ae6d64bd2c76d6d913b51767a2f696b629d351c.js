
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return typeof "129" === "string";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f1("129", "129", f1);
FuzzerInjectionPoint(5);
f1(v8, v8, "129");
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);