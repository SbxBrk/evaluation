
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        const v3 = { arguments: e2 };
FuzzerInjectionPoint(6);
        const t5 = d8.serializer.serialize;
FuzzerInjectionPoint(7);
        t5(v3);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);