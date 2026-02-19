
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(4);
            v10 = a7;
FuzzerInjectionPoint(5);
            const v11 = ("55855").repeat(a7);
FuzzerInjectionPoint(6);
            v11.slice(v11);
FuzzerInjectionPoint(7);
            function f13() {
FuzzerInjectionPoint(8);
                return "55855";
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return "55855";
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { f6(196); } catch (e) {}
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f1(196, f1, f1);
FuzzerInjectionPoint(17);
const v16 = f1(v15, v15, 196);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
v15(v16, 196, v15);
FuzzerInjectionPoint(20);