
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    valueOf(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        Object.defineProperty(v0, "length", { configurable: true, value: a5 });
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C1();
FuzzerInjectionPoint(8);
try { v7.valueOf(); } catch (e) {}