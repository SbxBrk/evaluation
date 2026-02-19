
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();
FuzzerInjectionPoint(3);
    try { ("b").localeCompare("padEnd", v4); } catch (e) {}
FuzzerInjectionPoint(4);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
        const v13 = { 68: a11, [a10]: "exec" };
FuzzerInjectionPoint(6);
        return "b";
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f9(f0, f0, a1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);