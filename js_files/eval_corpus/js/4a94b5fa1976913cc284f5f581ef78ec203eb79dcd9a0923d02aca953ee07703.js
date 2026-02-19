
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { ("g").localeCompare("padEnd", "byteOffset", "padEnd", "padEnd"); } catch (e) {}
FuzzerInjectionPoint(3);
    return "byteOffset";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f1("byteOffset", "byteOffset", f1);
FuzzerInjectionPoint(6);
f1(v8, v8, "byteOffset");
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v8, v8, f1);
FuzzerInjectionPoint(9);