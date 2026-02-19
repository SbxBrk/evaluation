
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    a2.then = f5;
FuzzerInjectionPoint(6);
    await Set;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(Set);
FuzzerInjectionPoint(10);
new Uint8Array(1508291453);
FuzzerInjectionPoint(11);