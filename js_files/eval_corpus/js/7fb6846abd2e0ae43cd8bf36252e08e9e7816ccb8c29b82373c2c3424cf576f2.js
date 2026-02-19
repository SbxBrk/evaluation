
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = typeof true;
FuzzerInjectionPoint(3);
    "undefined" == "undefined";
FuzzerInjectionPoint(4);
    v2 === "undefined";
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(12);
    v6();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v9.toString = f10;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v9] = v9;

}