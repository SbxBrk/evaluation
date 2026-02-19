
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [394871.18181044445,1.7976931348623157e+308,-2.2250738585072014e-308,0.08811347659063196,2.4839815500170577,1000000000.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = Math.sin(v0);
FuzzerInjectionPoint(4);
    v3 & v3;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(12);
    v5();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C13 extends Set {

    [v8] = v8;

}