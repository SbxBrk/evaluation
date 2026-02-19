
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = undefined[v4](); } catch (e) {}
FuzzerInjectionPoint(5);
    try { ("b").localeCompare("padEnd", v4); } catch (e) {}
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0();
FuzzerInjectionPoint(9);
f0(v10, v10);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v10, f0);
FuzzerInjectionPoint(12);