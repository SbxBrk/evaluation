
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.541698215093791e+308,1.733295342103234e+308,4.639663596105262,486920.5682355056,1e-15,23.405572694022794,2.0,-2.6177857152419965e+307,-1000000000000.0,3.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.match] = f1;
FuzzerInjectionPoint(6);
try { ("execution").matchAll(v0); } catch (e) {}
FuzzerInjectionPoint(7);