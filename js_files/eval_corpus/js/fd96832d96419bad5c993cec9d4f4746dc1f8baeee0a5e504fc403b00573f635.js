
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(4);
    function f10(a11) {
FuzzerInjectionPoint(5);
        const v16 = Array(43280);
FuzzerInjectionPoint(6);
        const v17 = { __proto__: v16 };
FuzzerInjectionPoint(7);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(8);
        return "minor";
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f10();
FuzzerInjectionPoint(11);
    f10();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);