
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v5 = new Proxy(this, {});
FuzzerInjectionPoint(4);
        const v6 = v5.constructor;
FuzzerInjectionPoint(5);
        try { new v6(); } catch (e) {}
FuzzerInjectionPoint(6);
        v5[3953648775];
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C0(C0);