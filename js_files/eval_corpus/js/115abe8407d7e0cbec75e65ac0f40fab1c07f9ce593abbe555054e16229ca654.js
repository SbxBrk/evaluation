
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a5 ?? a5;
FuzzerInjectionPoint(3);
    const v9 = [];
FuzzerInjectionPoint(4);
    [a6,-620.044980364256,a4,Set,Set];
FuzzerInjectionPoint(5);
    const v11 = v9 === 204;
FuzzerInjectionPoint(6);
    v11 === v11;
FuzzerInjectionPoint(7);
    Math.log1p();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);