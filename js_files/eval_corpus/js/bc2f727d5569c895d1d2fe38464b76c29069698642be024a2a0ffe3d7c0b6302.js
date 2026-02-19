
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.prototype.constructor;
FuzzerInjectionPoint(4);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
    const v6 = new WeakMap();
FuzzerInjectionPoint(6);
    class C7 {

        constructor(a9, a10) {
FuzzerInjectionPoint(8);
            v6.set(this);
FuzzerInjectionPoint(9);
            gc("async");
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    const v15 = new C7();
FuzzerInjectionPoint(13);
    try { v15.constructor(); } catch (e) {}
FuzzerInjectionPoint(14);
    const v17 = new C7();
FuzzerInjectionPoint(15);
    const t14 = v17.constructor;
FuzzerInjectionPoint(16);
    new t14();
FuzzerInjectionPoint(17);
    const v20 = v17.constructor;
FuzzerInjectionPoint(18);
    new v20();
FuzzerInjectionPoint(19);
    new v20();
FuzzerInjectionPoint(20);
    const t19 = v17.constructor;
FuzzerInjectionPoint(21);
    new t19();
FuzzerInjectionPoint(22);
}