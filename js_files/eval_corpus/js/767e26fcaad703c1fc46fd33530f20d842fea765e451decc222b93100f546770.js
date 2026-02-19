
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a4.split.constructor;
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = v6(a3, v6); } catch (e) {}
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, "arguments", "arguments");
FuzzerInjectionPoint(8);