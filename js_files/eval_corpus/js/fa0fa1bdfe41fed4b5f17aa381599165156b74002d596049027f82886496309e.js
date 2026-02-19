
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.acosh("race");
FuzzerInjectionPoint(3);
    return v6 + v6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f1(f1, "race", "race");
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v8, v8, f1);
FuzzerInjectionPoint(9);