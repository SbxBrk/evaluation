
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3, a4) {
FuzzerInjectionPoint(3);
    }

    constructor(a6, a7) {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
gc();
FuzzerInjectionPoint(8);
function f13(a14, a15) {
FuzzerInjectionPoint(9);
    return 256;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Int8Array.toString = f13;
FuzzerInjectionPoint(12);
const v18 = constructor().load;
FuzzerInjectionPoint(13);
try { v18(Int8Array); } catch (e) {}