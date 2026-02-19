
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new BigInt64Array(128);
FuzzerInjectionPoint(4);
const v4 = v3[7];
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    return v4.toString(a6);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f5(C0); } catch (e) {}