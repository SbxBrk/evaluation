
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.toString();
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(12);
    v6();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C13 extends Set {

    [v8] = v8;

}