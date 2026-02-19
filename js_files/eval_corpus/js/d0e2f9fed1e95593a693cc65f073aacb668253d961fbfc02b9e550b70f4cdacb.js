
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = new WeakMap();
FuzzerInjectionPoint(3);
    class C3 {

        constructor(a5, a6) {
FuzzerInjectionPoint(5);
            v2.set(this);
FuzzerInjectionPoint(6);
            gc("async");
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    new C3();
FuzzerInjectionPoint(10);
    const v12 = new C3();
FuzzerInjectionPoint(11);
    const t10 = v12.constructor;
FuzzerInjectionPoint(12);
    new t10();
FuzzerInjectionPoint(13);
}