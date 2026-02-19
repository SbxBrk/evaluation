
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        class C4 {

        }
FuzzerInjectionPoint(6);
        a = C4.toString(C4, f2, f2, C4, a3);
FuzzerInjectionPoint(7);
        const t6 = {};
FuzzerInjectionPoint(8);
        t6.g = a;
FuzzerInjectionPoint(9);
        return f2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    f2(v0);
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    f2(f2);
FuzzerInjectionPoint(15);
`;
FuzzerInjectionPoint(16);
eval(v0);