
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const t2 = Uint8Array.bind(Uint8Array, f2, Uint8Array);
FuzzerInjectionPoint(4);
        const v5 = new t2();
FuzzerInjectionPoint(5);
        return v5;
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
    }
FuzzerInjectionPoint(12);
    v7.toString = f8;
FuzzerInjectionPoint(13);
    class C12 extends Set {

        [v7] = v7;

    }
FuzzerInjectionPoint(16);
    return Set;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0);
FuzzerInjectionPoint(19);
f0();