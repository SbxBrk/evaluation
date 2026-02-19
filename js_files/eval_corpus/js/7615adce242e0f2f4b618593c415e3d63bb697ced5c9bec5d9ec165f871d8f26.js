
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            const v6 = v5 - v5;
FuzzerInjectionPoint(5);
            const v7 = v6 << v6;
FuzzerInjectionPoint(6);
            new BigInt64Array();
FuzzerInjectionPoint(7);
            try { Int32Array.from(); } catch (e) {}
FuzzerInjectionPoint(8);
            const v13 = v5 != v7;
FuzzerInjectionPoint(9);
            v13 && v13;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
    return a2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0, f0, f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);