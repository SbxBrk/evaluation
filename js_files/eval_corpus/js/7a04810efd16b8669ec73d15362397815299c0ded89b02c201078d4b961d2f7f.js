
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.entries();
FuzzerInjectionPoint(4);
    const v4 = v3.__proto__;
FuzzerInjectionPoint(5);
    try { v4.next(v3, v4, v4); } catch (e) {}
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
const v7 = f2();
FuzzerInjectionPoint(10);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
    v7();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v8.toString = f9;
FuzzerInjectionPoint(16);
class C13 extends Set {

    [v8] = v8;

}