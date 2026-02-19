
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const t4 = f1()?.constructor;
FuzzerInjectionPoint(6);
    new t4(f0);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(14);
    v5();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v8.toString = f9;
FuzzerInjectionPoint(17);
class C13 extends Set {

    [v8] = v8;

}