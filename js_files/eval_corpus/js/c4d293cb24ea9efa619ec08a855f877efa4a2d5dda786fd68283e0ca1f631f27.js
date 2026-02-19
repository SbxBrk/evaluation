
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    ({}).constructor.seal(a2);
FuzzerInjectionPoint(4);
    v0.length = 19140;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(8);
    v0[3626054135] >>>= v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f1(f1, f1);
FuzzerInjectionPoint(11);
t9(v0);
FuzzerInjectionPoint(12);
f1(v0);
FuzzerInjectionPoint(13);