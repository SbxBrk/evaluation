
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a2.reduceRight(a3); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(5);
    v0.includes(a4, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(6);
    v7.seal(a2);
FuzzerInjectionPoint(7);
    v0.length = 19140;
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f1(f1, f1);
FuzzerInjectionPoint(11);
f1(v0);
FuzzerInjectionPoint(12);
f1(v0, v12);
FuzzerInjectionPoint(13);