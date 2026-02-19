
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2.p(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v4 = [Float32Array];
FuzzerInjectionPoint(6);
    try { v4.every(v3); } catch (e) {}
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f10(a11, a12) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(14);
    v7();
FuzzerInjectionPoint(15);
    return a11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v9.toString = f10;
FuzzerInjectionPoint(18);
class C14 extends Set {

    [v9] = v9;

}