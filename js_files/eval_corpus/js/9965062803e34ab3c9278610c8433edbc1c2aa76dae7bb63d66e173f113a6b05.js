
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
    v0.includes(a3, [-43087,536870888,257,-637473415,4,5,64,2]);
FuzzerInjectionPoint(6);
    return v7.preventExtensions(a2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f1(v0);
FuzzerInjectionPoint(9);
v11[4] = v11;
FuzzerInjectionPoint(10);
f1(v0, f1);
FuzzerInjectionPoint(11);