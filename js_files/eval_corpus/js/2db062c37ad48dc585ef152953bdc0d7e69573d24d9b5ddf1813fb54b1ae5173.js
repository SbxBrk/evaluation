
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    Math.atan2(129) | Int32Array;
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
const v7 = f2();
FuzzerInjectionPoint(7);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f10(a11, a12) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(10);
    v7();
FuzzerInjectionPoint(11);
    return 129;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v9.toString = f10;
FuzzerInjectionPoint(14);
class C14 extends Set {

    [v9] = v9;

}