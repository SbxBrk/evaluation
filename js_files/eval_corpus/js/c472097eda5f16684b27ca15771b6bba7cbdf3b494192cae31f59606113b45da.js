
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    try { v2.every(Map); } catch (e) {}
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v4[6] = v4;
FuzzerInjectionPoint(6);
    const v5 = v4.at();
FuzzerInjectionPoint(7);
    v5 | v5;
FuzzerInjectionPoint(8);
    v2[v5];
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f1();
FuzzerInjectionPoint(12);
v8();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(16);
    v8();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v11.toString = f12;
FuzzerInjectionPoint(19);
class C16 extends Set {

    [v11] = v11;

}