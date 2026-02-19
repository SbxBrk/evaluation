
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = constructor();
FuzzerInjectionPoint(4);
const v3 = v2.escape(C0);
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f4.constructor;
FuzzerInjectionPoint(9);
try { v6(v3); } catch (e) {}