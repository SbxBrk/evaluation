
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    constructor() {
FuzzerInjectionPoint(4);
        const v3 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v3(v0); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            v0[v5 + v5] = v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C1();