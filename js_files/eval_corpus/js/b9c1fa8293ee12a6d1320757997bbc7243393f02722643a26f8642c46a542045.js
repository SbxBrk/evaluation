
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v7 = String.fromCodePoint(13);
FuzzerInjectionPoint(4);
        try { JSON.parse(v7); } catch (e) {}
FuzzerInjectionPoint(5);
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = f4();
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0();
FuzzerInjectionPoint(12);
f0(v11, v11, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);