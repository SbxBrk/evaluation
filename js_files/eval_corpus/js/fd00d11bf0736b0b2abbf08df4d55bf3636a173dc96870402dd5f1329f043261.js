
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = new Date();
FuzzerInjectionPoint(4);
        v6.setUTCFullYear(9, 9, 9);
FuzzerInjectionPoint(5);
        return v6;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C1(9, 9);
FuzzerInjectionPoint(9);
const v10 = Int8Array.constructor;
FuzzerInjectionPoint(10);
try { v10(v8); } catch (e) {}