
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = {};
FuzzerInjectionPoint(4);
        v7.get = -1.13769966869491e+308;
FuzzerInjectionPoint(5);
        const v9 = new Proxy(a6, v7);
FuzzerInjectionPoint(6);
        try { gc(v9); } catch (e) {}
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C3(1073741823, C3);