
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [245830.67502081627,-5.088452634836554e+307,0.8591276222697919,4.0,-Infinity];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    a3[9] = -7917;
FuzzerInjectionPoint(4);
    a3.includes(a4, f2);
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v1);
FuzzerInjectionPoint(8);