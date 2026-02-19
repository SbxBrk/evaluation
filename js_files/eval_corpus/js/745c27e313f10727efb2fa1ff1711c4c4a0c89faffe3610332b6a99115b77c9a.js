
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = Math.tan(Float64Array); } catch (e) {}
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v6 = Math.expm1(Math);
FuzzerInjectionPoint(6);
    v6 << v6;
FuzzerInjectionPoint(7);
    const v8 = Math.atan2(129);
FuzzerInjectionPoint(8);
    v8 !== v8;
FuzzerInjectionPoint(9);
    const v10 = Math.acosh(129);
FuzzerInjectionPoint(10);
    v10 === v10;
FuzzerInjectionPoint(11);
    const v12 = v10 - v10;
FuzzerInjectionPoint(12);
    v12 >> v12;
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
const v15 = f2();
FuzzerInjectionPoint(17);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f18(a19, a20) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(20);
    v15();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v17.toString = f18;
FuzzerInjectionPoint(23);
class C22 extends Set {

    [v17] = v17;

}