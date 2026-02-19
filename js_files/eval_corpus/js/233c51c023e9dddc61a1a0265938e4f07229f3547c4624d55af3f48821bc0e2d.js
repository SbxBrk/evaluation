
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(4);
    v6.keys(a3);
FuzzerInjectionPoint(5);
    v6.seal(a2);
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f1(f1, f1);
FuzzerInjectionPoint(9);
v9.prototype = v9;
FuzzerInjectionPoint(10);
f1(v0, v9);
FuzzerInjectionPoint(11);