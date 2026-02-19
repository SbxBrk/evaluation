
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(6);
        const v2 = { isExtensible: f1 };
FuzzerInjectionPoint(7);
        let v3;
FuzzerInjectionPoint(8);
        try { v3 = v2.setPrototypeOf(); } catch (e) {}
FuzzerInjectionPoint(9);
        const v4 = v2.isExtensible;
FuzzerInjectionPoint(10);
        v4(v3, v4);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);