
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4.minimumIntegerDigits = 16;
FuzzerInjectionPoint(5);
    v1.toLocaleString(a4, a6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(F2, v1, F2);
FuzzerInjectionPoint(8);