
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static n(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = new WeakSet(a2);
FuzzerInjectionPoint(4);
        const v7 = Array();
FuzzerInjectionPoint(5);
        Object.defineProperty(v7, 32, { writable: true, value: v7 });
FuzzerInjectionPoint(6);
        const v9 = new Proxy(v7, v5);
FuzzerInjectionPoint(7);
        v9.concat();
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
try { C0.n(); } catch (e) {}