
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -324372176n === -324372176n;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        class C4 {

        }
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            const v7 = "p" + v5;
FuzzerInjectionPoint(8);
            v7 == v7;
FuzzerInjectionPoint(9);
            C4[v7] = v5;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v9 = { b: v2 };
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
    return -324372176n;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();