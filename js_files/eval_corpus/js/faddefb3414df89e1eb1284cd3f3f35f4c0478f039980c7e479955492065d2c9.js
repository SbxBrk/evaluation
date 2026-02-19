
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2072,39857,-25178,-1223372396,128,-1662061383,35452,9007199254740990,5,536870887];
FuzzerInjectionPoint(2);
const v2 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a4[198] = a6;
FuzzerInjectionPoint(5);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(6);
    const v9 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(7);
    v2.includes(a6, v9);
FuzzerInjectionPoint(8);
    v8.seal(a4);
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(v2);
FuzzerInjectionPoint(12);
f3(v2, Array, v0);
FuzzerInjectionPoint(13);