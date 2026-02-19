
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v6 = await v5;
FuzzerInjectionPoint(5);
    try { v6.call(); } catch (e) {}
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(Set, f1);
FuzzerInjectionPoint(9);