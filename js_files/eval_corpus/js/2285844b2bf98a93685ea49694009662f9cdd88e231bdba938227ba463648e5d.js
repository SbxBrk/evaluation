
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    const v2 = v1.unshift();
FuzzerInjectionPoint(4);
    v1[1];
FuzzerInjectionPoint(5);
    function F4() {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    F4.arguments = F4;
FuzzerInjectionPoint(9);
    const v6 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(10);
    const v7 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(11);
    function f8() {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v10 = Array(v2);
FuzzerInjectionPoint(14);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(15);
        const v12 = v10[v11];
FuzzerInjectionPoint(16);
        const v13 = v12 != v12;
FuzzerInjectionPoint(17);
        class C15 {

        }
FuzzerInjectionPoint(19);
        -820951.1312244651 instanceof C15;
FuzzerInjectionPoint(20);
        v13 || v13;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f18(a19) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Object.defineProperty(v7, "g", { configurable: true, get: f8, set: f18 });
FuzzerInjectionPoint(25);
    v6.toSpliced();
FuzzerInjectionPoint(26);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();