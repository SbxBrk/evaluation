
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(4);
        const v9 = {};
FuzzerInjectionPoint(5);
        function f10() {
FuzzerInjectionPoint(6);
            return f10;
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
const v14 = new C5(1073741823, C5);
FuzzerInjectionPoint(14);
const t13 = v14.constructor;
FuzzerInjectionPoint(15);
new t13(v14, v3);