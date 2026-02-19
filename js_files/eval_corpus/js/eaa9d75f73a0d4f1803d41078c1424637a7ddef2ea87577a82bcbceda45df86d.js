
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 10; v3++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Array();
FuzzerInjectionPoint(6);
    let [v6] = v1;
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f10(a11, a12) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(14);
    v7();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v9.toString = f10;
FuzzerInjectionPoint(17);
class C14 extends Set {

    [v9] = v9;

}