
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
Object.seal(v0);
FuzzerInjectionPoint(3);
function F3() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    v0.includes(-16887n, false);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3();
FuzzerInjectionPoint(8);