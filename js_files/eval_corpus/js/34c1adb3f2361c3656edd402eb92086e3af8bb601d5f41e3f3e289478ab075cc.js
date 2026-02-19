
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        try { Uint16Array(f3, Float64Array, v1); } catch (e) {}
FuzzerInjectionPoint(5);
        const v6 = new Uint16Array();
FuzzerInjectionPoint(6);
        const v8 = Symbol.toStringTag;
FuzzerInjectionPoint(7);
        v8.description;
FuzzerInjectionPoint(8);
        Symbol.for();
FuzzerInjectionPoint(9);
        Symbol.for(v8.description).description;
FuzzerInjectionPoint(10);
        Symbol.for();
FuzzerInjectionPoint(11);
        v6[v8];
FuzzerInjectionPoint(12);
        return f3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let v16;
FuzzerInjectionPoint(15);
    try { v16 = f3(); } catch (e) {}
FuzzerInjectionPoint(16);
    try { v16(); } catch (e) {}
FuzzerInjectionPoint(17);
    f3();
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v20 = f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f24(a25, a26) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(26);
    v20();
FuzzerInjectionPoint(27);
    return a25;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v23.toString = f24;
FuzzerInjectionPoint(30);
class C28 extends Set {

    [v23] = v23;

}