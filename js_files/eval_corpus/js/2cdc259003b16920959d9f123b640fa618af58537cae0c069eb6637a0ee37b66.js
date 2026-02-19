
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v3 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v3(this, v3, a2, a2); } catch (e) {}
FuzzerInjectionPoint(5);
        const v7 = new Proxy(this, {});
FuzzerInjectionPoint(6);
        v7.__proto__;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C0();