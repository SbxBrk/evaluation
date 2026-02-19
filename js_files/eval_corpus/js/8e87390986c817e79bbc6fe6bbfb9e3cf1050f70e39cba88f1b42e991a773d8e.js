
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v4 = new Date();
FuzzerInjectionPoint(5);
    return ({ __proto__: v4 }).setMinutes(C0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C0.valueOf = f1;
FuzzerInjectionPoint(8);
try { C0.valueOf(C0); } catch (e) {}