
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        for (let i6 = 0, i7 = 10;

            (() => {
FuzzerInjectionPoint(5);
                const v8 = i6 < i7;
FuzzerInjectionPoint(6);
                v8 && v8;
FuzzerInjectionPoint(7);
                return v8;
FuzzerInjectionPoint(8);
            })();

            i6++, i7--) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = f1(f1, f0);
FuzzerInjectionPoint(14);
    const v17 = f1();
FuzzerInjectionPoint(15);
    f1(v17, v17);
FuzzerInjectionPoint(16);
    return v16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(19);
    const v23 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(20);
    v23.constructor = f0;
FuzzerInjectionPoint(21);
    const t20 = v23.constructor;
FuzzerInjectionPoint(22);
    t20();
FuzzerInjectionPoint(23);
    return f19;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v26 = f19();
FuzzerInjectionPoint(26);
f19(v26, v26, f0);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(28);
f19();