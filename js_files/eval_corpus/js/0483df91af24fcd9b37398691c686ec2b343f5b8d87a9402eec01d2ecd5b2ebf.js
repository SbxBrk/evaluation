
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        gc({});
FuzzerInjectionPoint(4);
        const v6 = new Int32Array();
FuzzerInjectionPoint(5);
        function f7(a8, a9) {
FuzzerInjectionPoint(6);
            const v10 = { ...v6 };
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);