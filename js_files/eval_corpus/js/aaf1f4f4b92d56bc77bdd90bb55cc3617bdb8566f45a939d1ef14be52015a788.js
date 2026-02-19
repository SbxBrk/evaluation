
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.acosh();
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(5);
            v11 = a8;
FuzzerInjectionPoint(6);
            let v12;
FuzzerInjectionPoint(7);
            try { v12 = ("55855").repeat(v5); } catch (e) {}
FuzzerInjectionPoint(8);
            const v13 = v12.slice(v12);
FuzzerInjectionPoint(9);
            function f14() {
FuzzerInjectionPoint(10);
                return v13;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a9;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f7(a3, a3, "55855");
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
v16();
FuzzerInjectionPoint(22);