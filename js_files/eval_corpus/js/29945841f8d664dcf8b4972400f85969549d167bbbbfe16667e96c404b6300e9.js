
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            function f3(a4) {
FuzzerInjectionPoint(5);
                return f3;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            a = f3;
FuzzerInjectionPoint(8);
        } catch(e6) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v7 = new C0();
FuzzerInjectionPoint(13);
function f8() {
FuzzerInjectionPoint(14);
    v7.toString();
FuzzerInjectionPoint(15);
    return C0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(20);
f8();