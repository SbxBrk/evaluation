
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        for (let i6 = 0, i7 = 10; (v1 / 8) << 3;) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(6);
            return 8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v19 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v22 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f23(a24, a25) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v19);
FuzzerInjectionPoint(16);
    v19();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v22.toString = f23;
FuzzerInjectionPoint(19);
class C27 extends Set {

    [v22] = v22;

}