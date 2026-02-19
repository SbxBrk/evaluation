
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v5 = undefined % undefined;
FuzzerInjectionPoint(4);
    const v6 = v5--;
FuzzerInjectionPoint(5);
    const v7 = v5 - v5;
FuzzerInjectionPoint(6);
    for (const v8 of v2) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(9);
        v2[64n];
FuzzerInjectionPoint(10);
        return f9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f9(v5, v7, 12, v6);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);