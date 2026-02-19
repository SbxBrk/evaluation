
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return {};
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(6);
    v4[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
        const t7 = a9.constructor;
FuzzerInjectionPoint(9);
        t7(v4);
FuzzerInjectionPoint(10);
        return v4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { f8(1073741823n); } catch (e) {}
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v15 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f19(a20, a21) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(20);
    v15();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v18.toString = f19;
FuzzerInjectionPoint(23);
class C23 extends Set {

    [v18] = v18;

}