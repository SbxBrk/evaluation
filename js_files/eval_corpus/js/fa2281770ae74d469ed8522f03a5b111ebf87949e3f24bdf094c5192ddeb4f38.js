
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -4096n != -4096n;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v8 = [-4096n,-4096n,-4096n] === 204;
FuzzerInjectionPoint(4);
    var g = v8;
FuzzerInjectionPoint(5);
    --g;
FuzzerInjectionPoint(6);
    v8 === v1;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(-4096n, f3, 204);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);