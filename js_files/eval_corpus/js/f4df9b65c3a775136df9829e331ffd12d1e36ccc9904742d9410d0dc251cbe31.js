
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            let v6 = v5 * v5;
FuzzerInjectionPoint(5);
            v6++;
FuzzerInjectionPoint(6);
            const v8 = v5 % v6;
FuzzerInjectionPoint(7);
            try { v8(v8, v8); } catch (e) {}
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);