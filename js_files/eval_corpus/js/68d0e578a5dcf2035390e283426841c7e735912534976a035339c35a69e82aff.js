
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
            const v15 = typeof a11 === "string";
FuzzerInjectionPoint(6);
            const t5 = {};
FuzzerInjectionPoint(7);
            t5.e = v15;
FuzzerInjectionPoint(8);
            return a5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f9(f9, f9);
FuzzerInjectionPoint(11);
        try { ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f19() {
FuzzerInjectionPoint(14);
        return f19;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f4(2, f4);
FuzzerInjectionPoint(19);
v20(v20, f4, Math, "55855");
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4(v20, f4, Math);
FuzzerInjectionPoint(22);