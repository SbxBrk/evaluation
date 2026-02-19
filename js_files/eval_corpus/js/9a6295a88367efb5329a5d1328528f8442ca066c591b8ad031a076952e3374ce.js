
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        v6.construct = Symbol;
FuzzerInjectionPoint(5);
        const v8 = new Proxy(a5, v6);
FuzzerInjectionPoint(6);
        try { new v8(Symbol, a4, 1073741823, v8); } catch (e) {}
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(1073741823, C2);