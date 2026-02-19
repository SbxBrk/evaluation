
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -51046n;
FuzzerInjectionPoint(2);
const v2 = [-2147483647,-63467,256,10000,-128115147];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    v0 <<= 31363n;
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
v2[v7] = f3;
FuzzerInjectionPoint(9);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    v2[v2] = 4294967295n;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F9(f3, f3, v0);
FuzzerInjectionPoint(14);
new F9(F9, v2, v7);
FuzzerInjectionPoint(15);