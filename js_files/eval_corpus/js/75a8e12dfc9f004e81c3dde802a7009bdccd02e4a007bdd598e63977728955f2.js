
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        a6(a6);
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    a2.then = f5;
FuzzerInjectionPoint(7);
    await Set;
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(Set).then(f1);
FuzzerInjectionPoint(11);