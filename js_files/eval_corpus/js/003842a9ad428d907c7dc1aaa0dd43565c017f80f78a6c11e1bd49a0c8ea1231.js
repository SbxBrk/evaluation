
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = new SharedArrayBuffer(Infinity);
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C1.constructor = f2;
FuzzerInjectionPoint(8);
const v5 = C1.constructor;
FuzzerInjectionPoint(9);
try { v5(); } catch (e) {}