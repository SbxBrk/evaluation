
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function F1(a3, a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new Int16Array(10000);
FuzzerInjectionPoint(6);
    for (const v7 in v6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);