
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
Object.seal(v0);
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const t3 = d8.serializer.serialize;
FuzzerInjectionPoint(5);
    t3(v0);
FuzzerInjectionPoint(6);
    return Object;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3.apply(f3, f3, f3, v0);
FuzzerInjectionPoint(9);