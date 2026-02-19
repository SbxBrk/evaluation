
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2[6] = v2;
FuzzerInjectionPoint(5);
    const v3 = v2.at();
FuzzerInjectionPoint(6);
    v3 | v3;
FuzzerInjectionPoint(7);
    v1[v3];
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v6 = f0();
FuzzerInjectionPoint(11);
v6();
FuzzerInjectionPoint(12);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f10(a11, a12) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(15);
    v6();
FuzzerInjectionPoint(16);
    return a11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v9.toString = f10;
FuzzerInjectionPoint(19);
class C14 extends Set {

    [v9] = v9;

}