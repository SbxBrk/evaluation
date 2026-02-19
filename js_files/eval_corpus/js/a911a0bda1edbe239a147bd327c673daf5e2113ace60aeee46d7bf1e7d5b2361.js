
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(9);
    const t8 = a7.constructor;
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
    const v11 = a8 ?? a7;
FuzzerInjectionPoint(12);
    v11.prototype = v11;
FuzzerInjectionPoint(13);
    new v11(-9.987348394434265e+307, v1, F2);
FuzzerInjectionPoint(14);
    const v13 = a6 ?? a6;
FuzzerInjectionPoint(15);
    v13.name = v13;
FuzzerInjectionPoint(16);
    v13 ?? v13;
FuzzerInjectionPoint(17);
    function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(18);
        a17.d = a17;
FuzzerInjectionPoint(19);
        a17 < a17;
FuzzerInjectionPoint(20);
        return a19;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    try { f16.apply(a7, a6); } catch (e) {}
FuzzerInjectionPoint(23);
    let v23;
FuzzerInjectionPoint(24);
    try { v23 = f16(f4, F2, 23588); } catch (e) {}
FuzzerInjectionPoint(25);
    v23 >> v23;
FuzzerInjectionPoint(26);
    f4 * 23588;
FuzzerInjectionPoint(27);
    return f16;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f5(F2, F2, f5);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(31);
f5(f4, f4);
FuzzerInjectionPoint(32);