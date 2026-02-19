
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static toString(a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        v6.getOwnPropertyDescriptor = -128n;
FuzzerInjectionPoint(5);
        const v8 = new Proxy(Int16Array, v6);
FuzzerInjectionPoint(6);
        for (const v9 in v8) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
try { Math.expm1(C1); } catch (e) {}