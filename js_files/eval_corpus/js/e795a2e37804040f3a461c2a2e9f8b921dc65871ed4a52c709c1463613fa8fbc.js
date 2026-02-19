
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = Uint8Array.bind(Uint8Array, f2, Uint8Array);
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = v4(v4, v4); } catch (e) {}
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
    function f8(a9, a10) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
        return f2();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v7.toString = f8;
FuzzerInjectionPoint(14);
    class C12 extends Set {

        [v7] = v7;

    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0(f0);