
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v10 = ({}).constructor.is(a6);
FuzzerInjectionPoint(4);
        function f11() {
FuzzerInjectionPoint(5);
            return a1;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f12() {
FuzzerInjectionPoint(8);
            return a2;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        function f13(a14) {
FuzzerInjectionPoint(11);
            return a14;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        Object.defineProperty(f11, Symbol, { get: f12, set: f13 });
FuzzerInjectionPoint(14);
        v10 && v10;
FuzzerInjectionPoint(15);
        return a2;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f4(f4, f4);
FuzzerInjectionPoint(18);
    return f4();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v19 = f0();
FuzzerInjectionPoint(21);
const v20 = f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v20, v19, v19);
FuzzerInjectionPoint(24);