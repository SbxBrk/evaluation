
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ({}).constructor;
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        "p" + v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v2();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f16(a17, a18) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(16);
    v12();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v15.toString = f16;
FuzzerInjectionPoint(19);
class C20 extends Set {

    [v15] = v15;

}