
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh(Math);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
            const v15 = typeof a11 === "number";
FuzzerInjectionPoint(6);
            const t5 = {};
FuzzerInjectionPoint(7);
            t5.e = v15;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f9(f9, f9);
FuzzerInjectionPoint(10);
        try { ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f19() {
FuzzerInjectionPoint(13);
        return f19;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f4(4, f4);
FuzzerInjectionPoint(18);
t16();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);