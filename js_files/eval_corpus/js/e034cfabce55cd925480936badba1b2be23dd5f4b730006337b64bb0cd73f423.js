
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [245830.67502081627,-5.088452634836554e+307,0.8591276222697919,4.0,-Infinity];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    a2[9] = a2;
FuzzerInjectionPoint(4);
    a2.includes(a3, f1);
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(v0);
FuzzerInjectionPoint(8);