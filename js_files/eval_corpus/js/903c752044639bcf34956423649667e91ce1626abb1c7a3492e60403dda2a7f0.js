
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return Set;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v2.toString = f3;
FuzzerInjectionPoint(7);
    v2.toString();
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v5 = f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f8(a9, a10) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(15);
    v5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v7.toString = f8;
FuzzerInjectionPoint(18);
class C12 extends Set {

    [v7] = v7;

}