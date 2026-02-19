
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
const v2 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4[1] = a4;
FuzzerInjectionPoint(5);
    return { __proto__: v1 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(v2);
FuzzerInjectionPoint(8);
f3(v1);
FuzzerInjectionPoint(9);