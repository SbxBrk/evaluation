
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        (typeof 5846n)[1];
FuzzerInjectionPoint(4);
        const v12 = ("stack").lastIndexOf();
FuzzerInjectionPoint(5);
        function f13() {
FuzzerInjectionPoint(6);
            function f14() {
FuzzerInjectionPoint(7);
                const v17 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(8);
                v17[0] = v17[0];
FuzzerInjectionPoint(9);
                return f14;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f14();
FuzzerInjectionPoint(12);
            return f13;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f13();
FuzzerInjectionPoint(15);
        const t13 = f13();
FuzzerInjectionPoint(16);
        t13();
FuzzerInjectionPoint(17);
        return v12;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5(f5(), a2, f0);
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    return a2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v26 = f0(f0, f0, f0);
FuzzerInjectionPoint(24);
const v27 = f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(v26, v27, f0);
FuzzerInjectionPoint(27);