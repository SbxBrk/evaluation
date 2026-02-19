
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    async function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        let v9 = a2 & a2;
FuzzerInjectionPoint(4);
        return v9--;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4();
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0.call(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);