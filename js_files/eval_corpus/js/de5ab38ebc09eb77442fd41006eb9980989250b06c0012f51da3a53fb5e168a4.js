
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [64,-3,-182387972,-45036,655368479,-983039726];
FuzzerInjectionPoint(2);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v1.length >>= 65537;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3.valueOf = f4;
FuzzerInjectionPoint(8);
v1.includes(-1.5268606567169681e+308, v3);
FuzzerInjectionPoint(9);