
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Math[-599853897] = F0;
FuzzerInjectionPoint(5);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
    const v5 = { ...Math };
FuzzerInjectionPoint(7);
    Math[-1199707794 / v4] = v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);