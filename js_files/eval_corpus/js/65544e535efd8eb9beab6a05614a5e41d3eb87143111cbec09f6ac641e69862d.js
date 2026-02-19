
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try { BigInt.asUintN(BigInt, Symbol); } catch (e) {}
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(10);
    v4();
FuzzerInjectionPoint(11);
    return a10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v7.toString = f8;
FuzzerInjectionPoint(14);
class C12 extends Set {

    [v7] = v7;

}