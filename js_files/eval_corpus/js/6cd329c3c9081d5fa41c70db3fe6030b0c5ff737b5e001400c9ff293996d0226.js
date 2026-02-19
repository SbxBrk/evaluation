
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a4[16] = a4;
FuzzerInjectionPoint(6);
    const v6 = Uint16Array.of(v1, a4, Uint16Array, Uint16Array);
FuzzerInjectionPoint(7);
    v6[0] = v6;
FuzzerInjectionPoint(8);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
        const v13 = v6[Symbol.toStringTag];
FuzzerInjectionPoint(10);
        try { v13.replace(); } catch (e) {}
FuzzerInjectionPoint(11);
        v13[3] = v13;
FuzzerInjectionPoint(12);
        class C15 {

        }
FuzzerInjectionPoint(14);
        C15.name = C15;
FuzzerInjectionPoint(15);
        return f2;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f7(a3, a3, f7());
FuzzerInjectionPoint(18);
    return { [a3]: C0 };
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2(v1, C0);
FuzzerInjectionPoint(21);
class C20 {

    constructor(a22, a23) {
FuzzerInjectionPoint(23);
        f2(this, v1);
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(25);
        f2(this, v1);
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
new C20();