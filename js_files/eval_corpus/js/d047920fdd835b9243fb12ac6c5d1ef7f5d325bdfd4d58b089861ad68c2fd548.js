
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
        const v10 = new Proxy(a7, {});
FuzzerInjectionPoint(6);
        new v10(v2, Proxy);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
try { new C4(v3, v3); } catch (e) {}