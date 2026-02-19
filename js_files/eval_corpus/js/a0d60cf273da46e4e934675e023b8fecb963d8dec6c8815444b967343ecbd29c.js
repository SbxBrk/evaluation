
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        class C3 {

        }
FuzzerInjectionPoint(5);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            const v6 = "p" + v4;
FuzzerInjectionPoint(7);
            v6 == v6;
FuzzerInjectionPoint(8);
            C3[v6] = v4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v8 = { b: 3n };
FuzzerInjectionPoint(11);
        return f1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    return f2();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();