
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(3);
    Math.log2([536870912,4]);
FuzzerInjectionPoint(4);
    v4.a;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f12(a13, a14) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(12);
    v9();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v11.toString = f12;
FuzzerInjectionPoint(15);
class C16 extends Set {

    [v11] = v11;

}