
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        gc({});
FuzzerInjectionPoint(4);
        const v7 = new Int32Array();
FuzzerInjectionPoint(5);
        function f8(a9, a10) {
FuzzerInjectionPoint(6);
            const v11 = { ...v7 };
FuzzerInjectionPoint(7);
            return 1073741825n;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);