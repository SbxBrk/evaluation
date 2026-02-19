
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(3);
        const v2 = {};
FuzzerInjectionPoint(4);
        try { v2.setPrototypeOf(); } catch (e) {}
FuzzerInjectionPoint(5);
        `536870912${64}-2147483647`;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);