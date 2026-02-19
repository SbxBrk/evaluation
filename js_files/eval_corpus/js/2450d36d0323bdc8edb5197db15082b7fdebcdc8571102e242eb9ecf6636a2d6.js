
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v7 = 0; v7 < 25; v7++) {
FuzzerInjectionPoint(2);
    gc({});
FuzzerInjectionPoint(3);
    const v12 = new Int32Array();
FuzzerInjectionPoint(4);
    function f13(a14, a15) {
FuzzerInjectionPoint(5);
        const v16 = { ...v12 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);