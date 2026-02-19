
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["global"];
FuzzerInjectionPoint(2);
class C2 {

    constructor() {
FuzzerInjectionPoint(4);
        const v4 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v4(); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            v1[v6 - v6] = v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C2();