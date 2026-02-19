
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
v8[102] = 122;
FuzzerInjectionPoint(3);
const v9 = { ...v8 };
FuzzerInjectionPoint(4);
3 || 6;
FuzzerInjectionPoint(5);
function f21(a22, a23, a24, a25) {
FuzzerInjectionPoint(6);
    [] = a24;
FuzzerInjectionPoint(7);
    return Symbol;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);