
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        Symbol.iterator;
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = f1();
FuzzerInjectionPoint(7);
    const v9 = `
FuzzerInjectionPoint(8);
        function f10(a11, a12) {
FuzzerInjectionPoint(9);
            return f10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    `;
FuzzerInjectionPoint(12);
    eval(v9);
FuzzerInjectionPoint(13);
    return v8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);