
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    C5.apply(a4, v1);
FuzzerInjectionPoint(6);
    return C5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f2(); } catch (e) {}