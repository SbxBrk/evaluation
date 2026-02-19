
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #a;

}
FuzzerInjectionPoint(4);
class C1 extends C0 {

}
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    new C1();
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v5 = f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f8(a9, a10) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(15);
    v5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v7.toString = f8;
FuzzerInjectionPoint(18);
class C12 extends Set {

    [v7] = v7;

}