
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = this?.constructor;
FuzzerInjectionPoint(4);
        try { new v6(); } catch (e) {}
FuzzerInjectionPoint(5);
        "number" & 1861542211;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v9 = new C2();
FuzzerInjectionPoint(9);
const v10 = new C2("number", v9);
FuzzerInjectionPoint(10);
const t9 = v10.constructor;
FuzzerInjectionPoint(11);
new t9();