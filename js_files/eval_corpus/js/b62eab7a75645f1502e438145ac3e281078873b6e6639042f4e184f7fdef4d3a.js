
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u006071B/usgiy;
FuzzerInjectionPoint(2);
v1.b = v1;
FuzzerInjectionPoint(3);
class C2 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        const v8 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v8(); } catch (e) {}
FuzzerInjectionPoint(7);
        const t6 = (-4294967296).constructor;
FuzzerInjectionPoint(8);
        t6(v1);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C2();