
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static toString(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = {};
FuzzerInjectionPoint(4);
        Object.defineProperty(v5, "getPrototypeOf", { configurable: true, value: v5 });
FuzzerInjectionPoint(5);
        const v7 = new Proxy(Int16Array, v5);
FuzzerInjectionPoint(6);
        for (const v8 in v7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
try { Math.expm1(C0); } catch (e) {}