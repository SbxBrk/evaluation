
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v5 = new Uint16Array(1073741824);
FuzzerInjectionPoint(5);
    for (const v6 in v5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C1.constructor = f2;
FuzzerInjectionPoint(10);
const v7 = C1.constructor;
FuzzerInjectionPoint(11);
try { v7(f2, C1, v7, C1); } catch (e) {}