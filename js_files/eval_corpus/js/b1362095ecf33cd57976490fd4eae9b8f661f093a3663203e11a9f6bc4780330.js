
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1.4065687316636798e+308,1000.0,-2.2250738585072014e-308,1.4390663018460387e+308];
FuzzerInjectionPoint(2);
const v3 = [-4.0,-806764.978733124,0.10255272794716552];
FuzzerInjectionPoint(3);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.d = a6;
FuzzerInjectionPoint(6);
    this.a = a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = new F4(v3, 129);
FuzzerInjectionPoint(9);
for (const v10 in v9) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F4(v2, -2147483648);
FuzzerInjectionPoint(12);