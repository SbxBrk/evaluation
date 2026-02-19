
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483648;
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        v0[Symbol] = Uint8ClampedArray;
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    const v6 = f3();
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(10);
    v6();
FuzzerInjectionPoint(11);
    v0 ^= v0;
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
const t12 = eval.bind();
FuzzerInjectionPoint(14);
t12(v1);
FuzzerInjectionPoint(15);