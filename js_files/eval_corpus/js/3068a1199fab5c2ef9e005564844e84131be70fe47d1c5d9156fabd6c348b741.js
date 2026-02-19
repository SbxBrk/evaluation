
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        gc({});
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 10; v7++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v8 = new Int32Array();
FuzzerInjectionPoint(8);
        function f9(a10, a11) {
FuzzerInjectionPoint(9);
            const v12 = { ...v8 };
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);