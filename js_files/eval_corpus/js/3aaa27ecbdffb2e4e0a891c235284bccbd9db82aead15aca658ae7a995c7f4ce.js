
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(8);
    a4 ?? a4;
FuzzerInjectionPoint(9);
    a6 ?? a6;
FuzzerInjectionPoint(10);
    a4 ?? a4;
FuzzerInjectionPoint(11);
    const v10 = a6 ?? a5;
FuzzerInjectionPoint(12);
    v10 ?? v10;
FuzzerInjectionPoint(13);
    const v12 = a6 ?? a6;
FuzzerInjectionPoint(14);
    v12 ?? v12;
FuzzerInjectionPoint(15);
    const v14 = a4 ?? a4;
FuzzerInjectionPoint(16);
    const v15 = v14 ?? v14;
FuzzerInjectionPoint(17);
    v15 ?? v15;
FuzzerInjectionPoint(18);
    const v17 = a5 ?? a5;
FuzzerInjectionPoint(19);
    v17 ?? v17;
FuzzerInjectionPoint(20);
    const v19 = v17 ?? v17;
FuzzerInjectionPoint(21);
    v19 ?? v19;
FuzzerInjectionPoint(22);
    function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(23);
        a23.d = a23;
FuzzerInjectionPoint(24);
        a23 < a23;
FuzzerInjectionPoint(25);
        return a25;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f22.e = f22;
FuzzerInjectionPoint(28);
    try { f22(f2, F0, 23588, 23588); } catch (e) {}
FuzzerInjectionPoint(29);
    const v29 = f2 * 23588;
FuzzerInjectionPoint(30);
    v29 >>> v29;
FuzzerInjectionPoint(31);
    return f3;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f3.e = f3;
FuzzerInjectionPoint(34);
f3(f2, F0, f3(F0, F0, f3));
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(36);
const v33 = f3(f2, f2, f2);
FuzzerInjectionPoint(37);
v33.e = v33;
FuzzerInjectionPoint(38);