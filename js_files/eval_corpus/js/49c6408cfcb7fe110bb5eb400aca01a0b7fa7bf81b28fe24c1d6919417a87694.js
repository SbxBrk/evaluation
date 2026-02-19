
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(839);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        a6[477] = a6;
FuzzerInjectionPoint(5);
        a6 & a6;
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f5(v2); } catch (e) {}
FuzzerInjectionPoint(9);
    f5(-4294967295);
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
const v11 = f3();
FuzzerInjectionPoint(14);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f14(a15, a16) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(17);
    v11();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v13.toString = f14;
FuzzerInjectionPoint(20);
class C18 extends Set {

    [v13] = v13;

}