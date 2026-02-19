
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v4 = 1 + BigInt64Array;
FuzzerInjectionPoint(5);
    let v5;
FuzzerInjectionPoint(6);
    try { v5 = v4.codePointAt(C0); } catch (e) {}
FuzzerInjectionPoint(7);
    v5 == v5;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f11(a12, a13) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(15);
    v7();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f11(v7, Set);
FuzzerInjectionPoint(18);
v10.toString = f11;
FuzzerInjectionPoint(19);
class C16 extends Set {

    [v10] = v10;

}