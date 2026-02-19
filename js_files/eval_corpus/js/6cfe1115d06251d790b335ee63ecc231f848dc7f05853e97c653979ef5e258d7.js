
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array(3);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v9 = {};
FuzzerInjectionPoint(4);
    const v10 = {};
FuzzerInjectionPoint(5);
    const v11 = {};
FuzzerInjectionPoint(6);
    const v12 = {};
FuzzerInjectionPoint(7);
    class C13 {

    }
FuzzerInjectionPoint(9);
    for (const v14 of v4) {
FuzzerInjectionPoint(10);
        const t9 = "-61519";
FuzzerInjectionPoint(11);
        t9[v14] = 6.269977271030725e+307;
FuzzerInjectionPoint(12);
        const b = C13;
FuzzerInjectionPoint(13);
        (a8 - v14) * -6;
FuzzerInjectionPoint(14);
        v14 % -6;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = new C13();
FuzzerInjectionPoint(17);
    const v21 = v20.constructor;
FuzzerInjectionPoint(18);
    const v22 = new v21();
FuzzerInjectionPoint(19);
    const v23 = v22.constructor;
FuzzerInjectionPoint(20);
    const v24 = new v23();
FuzzerInjectionPoint(21);
    const t20 = v20.constructor;
FuzzerInjectionPoint(22);
    const v26 = new t20(v23, v21);
FuzzerInjectionPoint(23);
    const t22 = v26.constructor;
FuzzerInjectionPoint(24);
    new t22(v11, "-61519", Uint16Array);
FuzzerInjectionPoint(25);
    const v30 = Math.log10();
FuzzerInjectionPoint(26);
    function f31(a32, a33, a34) {
FuzzerInjectionPoint(27);
        return v20;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v35 = f31(v30);
FuzzerInjectionPoint(30);
    const v36 = v35 ?? v35;
FuzzerInjectionPoint(31);
    try { v36.slice(6.269977271030725e+307, v10, v12, v35); } catch (e) {}
FuzzerInjectionPoint(32);
    const v38 = v35 ?? v35;
FuzzerInjectionPoint(33);
    try { v38.toString(v24, f31, v11); } catch (e) {}
FuzzerInjectionPoint(34);
    return v24;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f5();
FuzzerInjectionPoint(37);
f5();
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(39);
f5();