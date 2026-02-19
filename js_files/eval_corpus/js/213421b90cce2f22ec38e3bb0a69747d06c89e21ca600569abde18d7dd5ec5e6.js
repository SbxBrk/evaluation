
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740991,2147483647,-11,842,2498378,663988157,3,-536870912,268435441];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.d = Int16Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F2();
FuzzerInjectionPoint(7);
const t6 = v6.d;
FuzzerInjectionPoint(8);
new t6(v0);
FuzzerInjectionPoint(9);