
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F2(f0, f0);
FuzzerInjectionPoint(7);
    v1[4] = v1;
FuzzerInjectionPoint(8);
    v1[([4,-61572,9,1957989437,1073741824,128,-2]).at()];
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f0();
FuzzerInjectionPoint(12);
v10();
FuzzerInjectionPoint(13);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f14(a15, a16) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(16);
    v10();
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