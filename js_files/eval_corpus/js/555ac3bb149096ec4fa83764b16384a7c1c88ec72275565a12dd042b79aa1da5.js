
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(2);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(4);
        const v9 = {};
FuzzerInjectionPoint(5);
        function f10() {
FuzzerInjectionPoint(6);
            return constructor;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v9.get = f10;
FuzzerInjectionPoint(9);
        const v12 = new Proxy(a8, v9);
FuzzerInjectionPoint(10);
        try { new v12(); } catch (e) {}
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C5(1073741823, v3);