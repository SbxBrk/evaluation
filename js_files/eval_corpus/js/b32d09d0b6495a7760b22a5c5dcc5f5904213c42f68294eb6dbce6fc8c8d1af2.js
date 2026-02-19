
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            BigInt(v6);
FuzzerInjectionPoint(6);
            v6++;
FuzzerInjectionPoint(7);
            function f9() {
FuzzerInjectionPoint(8);
                return a3;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f4;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v10 = f4();
FuzzerInjectionPoint(14);
    v10();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
    v10();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F0();
FuzzerInjectionPoint(19);