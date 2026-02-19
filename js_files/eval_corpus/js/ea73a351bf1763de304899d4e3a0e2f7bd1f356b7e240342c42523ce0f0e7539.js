
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(4);
        const v5 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v5(); } catch (e) {}
FuzzerInjectionPoint(6);
        const v8 = Math.tan(-4.0);
FuzzerInjectionPoint(7);
        v8 >>> v8;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2();
FuzzerInjectionPoint(11);
new C2();
FuzzerInjectionPoint(12);
new Uint16Array(C2, -65535);
FuzzerInjectionPoint(13);
Uint16Array ** C2;