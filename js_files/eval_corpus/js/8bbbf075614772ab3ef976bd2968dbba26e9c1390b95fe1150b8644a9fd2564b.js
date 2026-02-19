
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v4 of [4,-61572,9,1957989437,1073741824,128,-2]) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        gc({});
FuzzerInjectionPoint(4);
        const v10 = new Int32Array();
FuzzerInjectionPoint(5);
        function f11(a12, a13) {
FuzzerInjectionPoint(6);
            const v14 = { ...v10 };
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);