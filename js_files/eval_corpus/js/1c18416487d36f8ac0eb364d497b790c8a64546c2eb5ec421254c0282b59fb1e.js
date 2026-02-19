
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 extends a2 {

    }
FuzzerInjectionPoint(4);
    return C3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
BigInt64Array.valueOf = f1;
FuzzerInjectionPoint(7);
const v6 = new Uint8Array(93);
FuzzerInjectionPoint(8);
try { v6.indexOf(Uint8Array, BigInt64Array); } catch (e) {}