
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    "message" in "d";
FuzzerInjectionPoint(4);
    return "message";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2.constructor = f3;
FuzzerInjectionPoint(7);
const v6 = v2.constructor;
FuzzerInjectionPoint(8);
try { v6(); } catch (e) {}
FuzzerInjectionPoint(9);