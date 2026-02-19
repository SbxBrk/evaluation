
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Float32Array();
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        v3[0] = -2;
FuzzerInjectionPoint(5);
        return a6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    f4(f1, f1);
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f13(a14, a15) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(16);
    v10();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v12.toString = f13;
FuzzerInjectionPoint(19);
class C17 extends Set {

    [v12] = v12;

}