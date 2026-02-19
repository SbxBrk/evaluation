
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.Locale;
FuzzerInjectionPoint(2);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(4);
        const v8 = {};
FuzzerInjectionPoint(5);
        function f9() {
FuzzerInjectionPoint(6);
            return v2;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v8.get = f9;
FuzzerInjectionPoint(9);
        const v11 = new Proxy(a7, v8);
FuzzerInjectionPoint(10);
        try { new v11(); } catch (e) {}
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v13 = new C4(1073741823, C4);
FuzzerInjectionPoint(14);
const t13 = v13.constructor;
FuzzerInjectionPoint(15);
new t13(v13, v2);