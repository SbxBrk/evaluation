
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return -1e-15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v10 = 3.0 ?? a7;
FuzzerInjectionPoint(8);
    for (let v12 = 0; v12 < 250; v12++) {
FuzzerInjectionPoint(9);
        Reflect.construct(f4, [], C3);
FuzzerInjectionPoint(10);
        v12++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v17 = v10 ?? a7;
FuzzerInjectionPoint(13);
    const t11 = "maxByteLength";
FuzzerInjectionPoint(14);
    t11[11] = a8;
FuzzerInjectionPoint(15);
    function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        try { length(); } catch (e) {}
FuzzerInjectionPoint(18);
        function f26(a27) {
FuzzerInjectionPoint(19);
            f26.length = f26;
FuzzerInjectionPoint(20);
            return a20;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        this.g = v10;
FuzzerInjectionPoint(23);
        this.e = a23;
FuzzerInjectionPoint(24);
        this.h = a22;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    new F18(-777274987, 1.3856912916520776e+307, v17, C3);
FuzzerInjectionPoint(27);
    new F18(C3, -1e-15, 3.0, C3);
FuzzerInjectionPoint(28);
    new F18(C3, a7, 1.3856912916520776e+307, 1.3856912916520776e+307);
FuzzerInjectionPoint(29);
    class C31 {

    }
FuzzerInjectionPoint(31);
    C31.name = C31;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f6();
FuzzerInjectionPoint(34);
f6();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(36);
f6();