
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0();
FuzzerInjectionPoint(5);
const v2 = f0();
FuzzerInjectionPoint(6);
0.31305500750536364 + 0.31305500750536364;
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(9);
        const v14 = this?.constructor;
FuzzerInjectionPoint(10);
        try { new v14(f0, 1.6520927442875455e+308, a10); } catch (e) {}
FuzzerInjectionPoint(11);
        a11++;
FuzzerInjectionPoint(12);
    }

    static value = Map;

    #f;

    #c = v1;

}
FuzzerInjectionPoint(17);
new C8(f0, 0.31305500750536364, v2, 1.6520927442875455e+308);
FuzzerInjectionPoint(18);
try {
FuzzerInjectionPoint(19);
const t0 = -3.3210444026879653;
FuzzerInjectionPoint(20);
t0();
FuzzerInjectionPoint(21);
} catch (e) {}
FuzzerInjectionPoint(22);
function f19() {
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(25);
function f22(a23, a24) {
FuzzerInjectionPoint(26);
    a23 ?? a23;
FuzzerInjectionPoint(27);
    f19();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
try { f22(Map, Map); } catch (e) {}
FuzzerInjectionPoint(30);
class C28 extends Set {

    [v21] = v21;

}