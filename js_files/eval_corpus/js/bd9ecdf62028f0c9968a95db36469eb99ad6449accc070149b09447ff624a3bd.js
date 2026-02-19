
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a4(); } catch (e) {}
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        a7(a7);
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    a2.then = f6;
FuzzerInjectionPoint(8);
    (await Set).call();
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(Set).then(f1);
FuzzerInjectionPoint(12);