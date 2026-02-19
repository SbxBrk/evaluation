
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "g";
FuzzerInjectionPoint(2);
class C1 {

    m(a3, a4) {
FuzzerInjectionPoint(4);
        ({"d":a4,"f":a4,"length":v0,} = v0);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v5 = new C1();
FuzzerInjectionPoint(8);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        v5.m();
FuzzerInjectionPoint(11);
    } catch(e11) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    ~a7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();