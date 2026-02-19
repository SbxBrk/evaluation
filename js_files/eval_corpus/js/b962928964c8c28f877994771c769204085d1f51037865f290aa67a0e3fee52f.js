
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(7);
                const v13 = ("55855").repeat();
FuzzerInjectionPoint(8);
                v13.slice(v13);
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return C2;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        let v15;
FuzzerInjectionPoint(13);
        try { v15 = f7(f0, C2, a5); } catch (e) {}
FuzzerInjectionPoint(14);
        v15.c = v15;
FuzzerInjectionPoint(15);
        return a4;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f3(C2, f0, f0);
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    return a1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();