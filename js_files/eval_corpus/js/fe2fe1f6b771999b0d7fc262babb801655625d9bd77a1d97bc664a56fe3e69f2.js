
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = Uint8Array.bind();
FuzzerInjectionPoint(4);
        try { v4(f2, v4); } catch (e) {}
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
        f2();
FuzzerInjectionPoint(11);
        return a1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v7.toString = f8;
FuzzerInjectionPoint(14);
    class C12 extends Set {

        [v7] = v7;

    }
FuzzerInjectionPoint(17);
    return Set;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0(gc());