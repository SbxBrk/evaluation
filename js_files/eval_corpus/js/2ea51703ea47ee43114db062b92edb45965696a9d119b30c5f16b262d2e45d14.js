
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

    static n(a4, a5) {
FuzzerInjectionPoint(5);
        (-703808212n) ** 16;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    const v11 = { e: C2 };
FuzzerInjectionPoint(10);
    function f12(a13, a14) {
FuzzerInjectionPoint(11);
        const v16 = new ArrayBuffer();
FuzzerInjectionPoint(12);
        const v18 = new DataView(v16);
FuzzerInjectionPoint(13);
        try { v18.getInt32(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f12();
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
    const v22 = v11.e;
FuzzerInjectionPoint(18);
    try { v22.n(); } catch (e) {}
FuzzerInjectionPoint(19);
    return f12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f8(16, C1);
FuzzerInjectionPoint(22);
f8(C1, C2);
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(24);
f8();