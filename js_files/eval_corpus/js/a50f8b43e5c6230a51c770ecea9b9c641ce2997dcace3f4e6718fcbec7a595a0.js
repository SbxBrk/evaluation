
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        Array().push(Uint8Array);
FuzzerInjectionPoint(4);
        return Uint8Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f13(a14, a15) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(17);
    v10();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v12.toString = f13;
FuzzerInjectionPoint(20);
class C17 extends Set {

    [v12] = v12;

}