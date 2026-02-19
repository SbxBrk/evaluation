
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = ("p").valueOf("p", f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(4);
    const v3 = v2--;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "p";
FuzzerInjectionPoint(7);
    t0(v3);
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v5 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f9(a10, a11) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(16);
    v5();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v8.toString = f9;
FuzzerInjectionPoint(19);
class C13 extends Set {

    [v8] = v8;

}