
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Array.findLast(); } catch (e) {}
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 25; v4++) {
FuzzerInjectionPoint(3);
    gc({});
FuzzerInjectionPoint(4);
    const v9 = new Int32Array();
FuzzerInjectionPoint(5);
    function f10(a11, a12) {
FuzzerInjectionPoint(6);
        const v13 = { ...v9 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);