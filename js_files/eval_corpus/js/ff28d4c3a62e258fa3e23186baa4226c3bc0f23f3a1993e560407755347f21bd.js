
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    eval();
FuzzerInjectionPoint(3);
    const v37 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        eval(v37);
FuzzerInjectionPoint(6);
    } catch(e39) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);