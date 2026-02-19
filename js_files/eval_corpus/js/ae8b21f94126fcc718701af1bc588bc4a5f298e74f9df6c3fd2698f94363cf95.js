
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
        } catch(e6) {
FuzzerInjectionPoint(5);
            const t4 = e6.constructor;
FuzzerInjectionPoint(6);
            t4();
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v11 = new Uint16Array(1750);
FuzzerInjectionPoint(11);
new Uint8Array(v11);