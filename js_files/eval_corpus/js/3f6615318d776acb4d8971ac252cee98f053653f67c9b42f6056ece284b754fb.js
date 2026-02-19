
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
            a9[2] = f4;
FuzzerInjectionPoint(6);
            const v12 = a10 << a10;
FuzzerInjectionPoint(7);
            v12 * v12;
FuzzerInjectionPoint(8);
            return f8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try { f8(a7, 270761.71247727633); } catch (e) {}
FuzzerInjectionPoint(11);
        f8(a6);
FuzzerInjectionPoint(12);
        return a7;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f4(Uint8Array, v2);
FuzzerInjectionPoint(15);
    return 270761.71247727633;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);