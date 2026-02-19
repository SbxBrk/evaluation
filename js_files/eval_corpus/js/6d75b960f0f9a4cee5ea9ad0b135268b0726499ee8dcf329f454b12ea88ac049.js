
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "0") {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v3 = {};
FuzzerInjectionPoint(4);
        v3.getOwnPropertyDescriptor = v1;
FuzzerInjectionPoint(5);
        const v5 = new Proxy(Uint8Array, v3);
FuzzerInjectionPoint(6);
        const v6 = { ...v5 };
FuzzerInjectionPoint(7);
    } catch(e7) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);