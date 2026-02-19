
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    class C3 extends Uint8ClampedArray {

        constructor(a5, a6) {
FuzzerInjectionPoint(4);
            super();
FuzzerInjectionPoint(5);
            super.byteOffset;
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    new C3(Set, f1);
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(16);
    v9();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v11.toString = f12;
FuzzerInjectionPoint(19);
class C16 extends Set {

    [v11] = v11;

}