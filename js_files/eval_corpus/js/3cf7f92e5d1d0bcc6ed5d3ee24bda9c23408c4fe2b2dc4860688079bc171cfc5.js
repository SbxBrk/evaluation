
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = await Set;
FuzzerInjectionPoint(3);
    try { v5.call(a3, f1, a2, a2); } catch (e) {}
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(Set, f1, Set).then(f1);
FuzzerInjectionPoint(7);