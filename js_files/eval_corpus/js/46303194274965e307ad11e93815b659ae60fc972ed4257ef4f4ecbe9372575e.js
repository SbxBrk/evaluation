
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        return f7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(6);
        const v8 = { isExtensible: f7 };
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        try { v8.setPrototypeOf(); } catch (e) {}
FuzzerInjectionPoint(10);
        const t9 = v8.isExtensible;
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);