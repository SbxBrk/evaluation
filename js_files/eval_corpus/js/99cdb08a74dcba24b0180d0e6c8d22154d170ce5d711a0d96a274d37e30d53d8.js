
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = new Float64Array();
FuzzerInjectionPoint(4);
        Array.isArray(1820);
FuzzerInjectionPoint(5);
        Array(1820).push();
FuzzerInjectionPoint(6);
        return v4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f14(a15, a16) {
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
    return a15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v13.toString = f14;
FuzzerInjectionPoint(20);
class C18 extends Set {

    [v13] = v13;

}