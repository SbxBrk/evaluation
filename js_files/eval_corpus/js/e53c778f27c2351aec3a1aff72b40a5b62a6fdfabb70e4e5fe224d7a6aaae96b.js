
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = new Date();
FuzzerInjectionPoint(5);
    v3.setYear(v3);
FuzzerInjectionPoint(6);
    return C0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C0.constructor = f1;
FuzzerInjectionPoint(9);
const v5 = C0.constructor;
FuzzerInjectionPoint(10);
v5(f1, f1, C0, v5, v5);