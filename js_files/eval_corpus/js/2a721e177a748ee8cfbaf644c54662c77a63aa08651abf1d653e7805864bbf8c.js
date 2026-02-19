
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "-4096";
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        v0 >>= v1;
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    const v4 = f2();
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(10);
    v4();
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
const t11 = eval.bind();
FuzzerInjectionPoint(13);
t11(v1);
FuzzerInjectionPoint(14);