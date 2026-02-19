
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return Float64Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Float64Array, "toString", { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    let v5;
FuzzerInjectionPoint(7);
    try { v5 = Math.tan(Float64Array); } catch (e) {}
FuzzerInjectionPoint(8);
    const v6 = v5--;
FuzzerInjectionPoint(9);
    Math.expm1();
FuzzerInjectionPoint(10);
    const t9 = 87;
FuzzerInjectionPoint(11);
    t9[536870888] &&= v6;
FuzzerInjectionPoint(12);
    return f3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
const v9 = f3();
FuzzerInjectionPoint(16);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f12(a13, a14) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(19);
    v9();
FuzzerInjectionPoint(20);
    return a13;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v11.toString = f12;
FuzzerInjectionPoint(23);
class C16 extends Set {

    [v11] = v11;

}