
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11811,9223372036854775807,536870889,1974291050,127,-16,-15,1073741825,11,7];
FuzzerInjectionPoint(2);
function F1(a3) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v4 = this?.constructor;
FuzzerInjectionPoint(5);
    try { new v4(v0); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);
new F1();
FuzzerInjectionPoint(9);
const v10 = new Float64Array(512);
FuzzerInjectionPoint(10);
for (const v14 in v10) {
FuzzerInjectionPoint(11);
    Array(1820);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
1820 | (v10 ^ Float64Array);
FuzzerInjectionPoint(14);