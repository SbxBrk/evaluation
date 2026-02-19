
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(4);
    const v8 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(5);
    v1.includes(16, v8);
FuzzerInjectionPoint(6);
    v7.seal(a3);
FuzzerInjectionPoint(7);
    v1.length = 19140;
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f2(16, v1, 16);
FuzzerInjectionPoint(11);
f2(f2(v1), v12, 16);
FuzzerInjectionPoint(12);