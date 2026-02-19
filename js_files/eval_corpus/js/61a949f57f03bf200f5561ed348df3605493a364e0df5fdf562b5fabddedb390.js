
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ("async").codePointAt("15");
FuzzerInjectionPoint(3);
    return ("async").codePointAt("async");
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1("15", f1, "15");
FuzzerInjectionPoint(6);
const v9 = f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v9, v9, v9);
FuzzerInjectionPoint(9);