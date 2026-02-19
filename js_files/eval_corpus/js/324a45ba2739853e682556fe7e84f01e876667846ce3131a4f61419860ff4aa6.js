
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
    v4.b = v3;
FuzzerInjectionPoint(6);
    v4.b;
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v7 = f2();
FuzzerInjectionPoint(11);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(14);
    v7();
FuzzerInjectionPoint(15);
    return a10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v8.toString = f9;
FuzzerInjectionPoint(18);
class C13 extends Set {

    [v8] = v8;

}