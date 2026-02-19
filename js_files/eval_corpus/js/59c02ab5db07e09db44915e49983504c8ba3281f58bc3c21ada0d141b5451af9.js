
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
const v6 = {};
FuzzerInjectionPoint(7);
v6.flavor = "d";
FuzzerInjectionPoint(8);
gc(v6);
FuzzerInjectionPoint(9);