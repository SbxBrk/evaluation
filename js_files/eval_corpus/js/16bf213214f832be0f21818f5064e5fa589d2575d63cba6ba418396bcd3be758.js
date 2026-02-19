
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Uint16Array(Uint8ClampedArray, Set);
FuzzerInjectionPoint(3);
    class C5 extends Uint8ClampedArray {

        constructor(a7, a8) {
FuzzerInjectionPoint(5);
            super(v4);
FuzzerInjectionPoint(6);
            function f9() {
FuzzerInjectionPoint(7);
                return f9;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    new C5(Uint8ClampedArray, f1);
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f14(a15, a16) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(19);
    v11();
FuzzerInjectionPoint(20);
    return a15;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v13.toString = f14;
FuzzerInjectionPoint(23);
class C18 extends Set {

    [v13] = v13;

}