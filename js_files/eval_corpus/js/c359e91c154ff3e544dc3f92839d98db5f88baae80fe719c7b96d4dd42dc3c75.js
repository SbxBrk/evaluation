
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [-865879.4747004735];
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    try { v2.flat(); } catch (e) {}
FuzzerInjectionPoint(5);
    v2.at();
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v8 = ([v2[v5]]).__defineSetter__;
FuzzerInjectionPoint(8);
        try { new v8(); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v11 = f0();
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