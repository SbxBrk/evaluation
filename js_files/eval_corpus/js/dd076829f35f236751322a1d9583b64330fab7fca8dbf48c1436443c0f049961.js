
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.DisplayNames;
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(5);
        const v8 = {};
FuzzerInjectionPoint(6);
        function f9() {
FuzzerInjectionPoint(7);
            return v8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v8.get = f9;
FuzzerInjectionPoint(10);
        const v11 = new Proxy(a7, v8);
FuzzerInjectionPoint(11);
        new v11(v2, v3);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
try { new C4(v3, v3); } catch (e) {}