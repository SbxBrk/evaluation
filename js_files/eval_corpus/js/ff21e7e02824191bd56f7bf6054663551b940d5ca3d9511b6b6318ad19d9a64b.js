
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v5 = [1073741824];
FuzzerInjectionPoint(5);
    with (2) {
FuzzerInjectionPoint(6);
        v0 -= v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v4 > v0;
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f10(a11, a12) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(16);
    v7();
FuzzerInjectionPoint(17);
    return a11;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v9.toString = f10;
FuzzerInjectionPoint(20);
class C14 extends Set {

    [v9] = v9;

}