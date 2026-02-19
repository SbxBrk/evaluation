
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v2 of [4,-61572,9,1957989437,1073741824,128,-2]) {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        gc({});
FuzzerInjectionPoint(4);
        const v8 = new Int32Array();
FuzzerInjectionPoint(5);
        function f9(a10, a11) {
FuzzerInjectionPoint(6);
            const v12 = { ...v8 };
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);