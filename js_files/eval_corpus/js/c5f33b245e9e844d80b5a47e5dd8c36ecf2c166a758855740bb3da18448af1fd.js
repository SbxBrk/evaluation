
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -4096n < -4096n;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = a4 === 204;
FuzzerInjectionPoint(4);
    Math.log(v7);
FuzzerInjectionPoint(5);
    v7 == v1;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f3();
FuzzerInjectionPoint(9);
f3(204, -4096n, v11);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(-4096n, v11, f3);
FuzzerInjectionPoint(12);