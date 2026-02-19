
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [257,-536870912,-4,-13,2147483647,-14,24200];
FuzzerInjectionPoint(3);
    try { ("b").localeCompare("padEnd", v4); } catch (e) {}
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f0();
FuzzerInjectionPoint(7);
f0(v8, v8, f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v8, v8, v8);
FuzzerInjectionPoint(10);