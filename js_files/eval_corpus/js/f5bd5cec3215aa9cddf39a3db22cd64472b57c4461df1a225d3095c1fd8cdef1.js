
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    const v4 = new WeakMap();
FuzzerInjectionPoint(4);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(6);
            v4.set(this);
FuzzerInjectionPoint(7);
            gc("async");
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C5();
FuzzerInjectionPoint(11);
    const v14 = new C5();
FuzzerInjectionPoint(12);
    const t11 = v14.constructor;
FuzzerInjectionPoint(13);
    new t11();
FuzzerInjectionPoint(14);
}