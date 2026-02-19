
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = {};
FuzzerInjectionPoint(4);
        function f6(a7) {
FuzzerInjectionPoint(5);
            return 9007199254740992n;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v5.get = f6;
FuzzerInjectionPoint(8);
        const v10 = new Proxy(a4, v5);
FuzzerInjectionPoint(9);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C1(1073741823, C1);