
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 10; v3++) {
FuzzerInjectionPoint(3);
        const t2 = {};
FuzzerInjectionPoint(4);
        t2.d = 7;
FuzzerInjectionPoint(5);
        const v5 = {};
FuzzerInjectionPoint(6);
        function f6(a7) {
FuzzerInjectionPoint(7);
            Math.random();
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(v5, "d", { configurable: true, enumerable: true, set: f6 });
FuzzerInjectionPoint(10);
        v5.d = 7;
FuzzerInjectionPoint(11);
        const t10 = {};
FuzzerInjectionPoint(12);
        t10.e = v2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);