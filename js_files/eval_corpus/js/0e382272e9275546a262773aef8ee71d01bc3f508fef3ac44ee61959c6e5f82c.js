
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v7 = typeof f3 === "function";
FuzzerInjectionPoint(5);
        new Uint32Array();
FuzzerInjectionPoint(6);
        Math[v7] = 4;
FuzzerInjectionPoint(7);
        v0 = 1073741825;
FuzzerInjectionPoint(8);
        return Math;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f16(a17, a18) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(18);
    v12();
FuzzerInjectionPoint(19);
    return a17;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v15.toString = f16;
FuzzerInjectionPoint(22);
class C20 extends Set {

    [v15] = v15;

}