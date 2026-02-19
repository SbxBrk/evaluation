
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = ({}).constructor.is(a2);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return f7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        return f8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9(a10) {
FuzzerInjectionPoint(10);
        return a10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(f7, Symbol, { get: f8, set: f9 });
FuzzerInjectionPoint(13);
    v6 && v6;
FuzzerInjectionPoint(14);
    return f9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(17);
f0(v13, v13, v13);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);