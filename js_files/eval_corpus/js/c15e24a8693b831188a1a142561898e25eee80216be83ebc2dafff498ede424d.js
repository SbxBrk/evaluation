
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return Infinity;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0.toString = f1;
FuzzerInjectionPoint(7);
try { JSON.parse(C0); } catch (e) {}