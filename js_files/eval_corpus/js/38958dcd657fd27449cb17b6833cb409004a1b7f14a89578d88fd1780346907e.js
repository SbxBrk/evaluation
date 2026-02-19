
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        Object.defineProperty(this, "p3", { configurable: true, enumerable: true, value: this });
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            this["p" + v3] = v3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
try { new C0(); } catch (e) {}