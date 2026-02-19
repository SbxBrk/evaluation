
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    ("p").substr(-33822, -33822).charCodeAt(C0);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
const v7 = f2();
FuzzerInjectionPoint(9);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(12);
    v7();
FuzzerInjectionPoint(13);
    return a12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v9.toString = f10;
FuzzerInjectionPoint(16);
class C14 extends Set {

    [v9] = v9;

}