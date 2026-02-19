
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static n(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const t7 = f4.constructor;
FuzzerInjectionPoint(9);
const t8 = t7(C0);
FuzzerInjectionPoint(10);
t8();