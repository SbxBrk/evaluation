
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    const v5 = [f2,f2];
FuzzerInjectionPoint(6);
    const v6 = [v5,v5];
FuzzerInjectionPoint(7);
    try { v6.some(); } catch (e) {}
FuzzerInjectionPoint(8);
    v5[128] = v4;
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f11(a12, a13) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(16);
    v8();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v10.toString = f11;
FuzzerInjectionPoint(19);
class C15 extends Set {

    [v10] = v10;

}