
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
const v3 = -4294967296 * -4294967296;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    a5--;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Date(-1000000000000.0);
FuzzerInjectionPoint(7);
const v10 = [v3,Date,v9,v2];
FuzzerInjectionPoint(8);
const v13 = new Proxy(v10, { defineProperty: f4 });
FuzzerInjectionPoint(9);
v13.c = v13;
FuzzerInjectionPoint(10);