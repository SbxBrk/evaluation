
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();
FuzzerInjectionPoint(3);
    try { undefined[v4](); } catch (e) {}
FuzzerInjectionPoint(4);
    try { ("b").localeCompare(a2, v4, v4); } catch (e) {}
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0(f0, f0));
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);