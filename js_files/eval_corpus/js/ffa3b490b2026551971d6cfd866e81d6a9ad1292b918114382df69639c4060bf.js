
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = [536870912,4];
FuzzerInjectionPoint(4);
        Math.exp(Int32Array);
FuzzerInjectionPoint(5);
        Math.log2(v3);
FuzzerInjectionPoint(6);
        return f2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f14(a15, a16) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(19);
    v10();
FuzzerInjectionPoint(20);
    return a15;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v13.toString = f14;
FuzzerInjectionPoint(23);
class C18 extends Set {

    [v13] = v13;

}