
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    new Date("o", undefined, Uint8ClampedArray, v1);
FuzzerInjectionPoint(4);
    ({}).constructor.seal(a3);
FuzzerInjectionPoint(5);
    v1.length = 19140;
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(9);
f2(v1);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);