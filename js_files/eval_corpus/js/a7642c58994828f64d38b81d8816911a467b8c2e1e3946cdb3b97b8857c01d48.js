
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v5, "valueOf", { get: f6 });
FuzzerInjectionPoint(10);
    let v7;
FuzzerInjectionPoint(11);
    try { v7 = v5.valueOf(); } catch (e) {}
FuzzerInjectionPoint(12);
    v7 > 7;
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v9 = f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f12(a13, a14) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(20);
    v9();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v11.toString = f12;
FuzzerInjectionPoint(23);
class C16 extends Set {

    [v11] = v11;

}