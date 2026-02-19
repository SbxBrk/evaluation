
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1595031952];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    v0[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = [129,-657547653,-3487,4294967296,2];
FuzzerInjectionPoint(7);
v5.valueOf = f1;
FuzzerInjectionPoint(8);
const v6 = [256,268435440,-14,-8,9,1,-2];
FuzzerInjectionPoint(9);
function F7(a9, a10) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    a10.copyWithin(a9);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F7(v5, v6);
FuzzerInjectionPoint(14);
Float64Array.from(v0);
FuzzerInjectionPoint(15);