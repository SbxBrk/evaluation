
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v4 = new Uint32Array();
FuzzerInjectionPoint(4);
        v4[0] = v4;
FuzzerInjectionPoint(5);
        const v6 = !9;
FuzzerInjectionPoint(6);
        Math.round();
FuzzerInjectionPoint(7);
        Math.sinh(v6);
FuzzerInjectionPoint(8);
        return Uint32Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
    f1();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v11 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f15(a16, a17) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(20);
    v11();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v14.toString = f15;
FuzzerInjectionPoint(23);
class C19 extends Set {

    [v14] = v14;

}