
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
v1[9] = false;
FuzzerInjectionPoint(3);
Object.seal(v1);
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const t4 = d8.serializer.serialize;
FuzzerInjectionPoint(6);
    t4(v1);
FuzzerInjectionPoint(7);
    return d8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4.apply();
FuzzerInjectionPoint(10);