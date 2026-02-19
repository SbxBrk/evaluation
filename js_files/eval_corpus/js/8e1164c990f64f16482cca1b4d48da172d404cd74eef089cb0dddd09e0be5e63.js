
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    ("bigint").localeCompare(a5, "string", "o");
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f3();
FuzzerInjectionPoint(6);
f3("o", v8, v8);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3("o", "string", "bigint");
FuzzerInjectionPoint(9);