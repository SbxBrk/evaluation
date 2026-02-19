
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    ({}).constructor.freeze(a3);
FuzzerInjectionPoint(4);
    v1.includes(16, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(5);
    v1.length = 19140;
FuzzerInjectionPoint(6);
    return 16;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2(v1);
FuzzerInjectionPoint(10);