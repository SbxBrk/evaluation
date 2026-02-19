
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static #c;

    toString(a2) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            -(typeof this);
FuzzerInjectionPoint(6);
            ("symbol").#c;
FuzzerInjectionPoint(7);
        } catch(e7) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v8 = new C0();
FuzzerInjectionPoint(12);
function f9() {
FuzzerInjectionPoint(13);
    v8.toString();
FuzzerInjectionPoint(14);
    return f9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f9();
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(19);
f9();