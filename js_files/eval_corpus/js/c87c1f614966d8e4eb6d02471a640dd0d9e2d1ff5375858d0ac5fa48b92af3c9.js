
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Set();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    let [v5] = v3;
FuzzerInjectionPoint(7);
    const v6 = {};
FuzzerInjectionPoint(8);
    function f7() {
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(v6, "valueOf", { get: f7 });
FuzzerInjectionPoint(12);
    let v8;
FuzzerInjectionPoint(13);
    try { v8 = v6.valueOf(f4, Set, v6, f4, f7); } catch (e) {}
FuzzerInjectionPoint(14);
    v8 > v8;
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v10 = f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f13(a14, a15) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(22);
    v10();
FuzzerInjectionPoint(23);
    return a14;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v12.toString = f13;
FuzzerInjectionPoint(26);
class C17 extends Set {

    [v12] = v12;

}