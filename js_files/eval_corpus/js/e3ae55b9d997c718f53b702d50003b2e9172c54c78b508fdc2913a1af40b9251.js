
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = ({}).constructor.freeze(a2);
FuzzerInjectionPoint(4);
    v0.includes(a4, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(5);
    v0.length = 27507;
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1(v0);
FuzzerInjectionPoint(10);