
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set([1120764774,8,-3,-2,-2,3,-4294967297,-65535]);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let [v4,v5,,v6] = v2;
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f10(a11, a12) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(11);
    v7();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v9.toString = f10;
FuzzerInjectionPoint(14);
class C14 extends Set {

    [v9] = v9;

}