
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,-3.0];
FuzzerInjectionPoint(2);
const v2 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [1935898983];
FuzzerInjectionPoint(5);
    v4[2] = v4;
FuzzerInjectionPoint(6);
    v4.unshift(v1, -0.0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.toString = f3;
FuzzerInjectionPoint(9);
const v7 = { [v2]: -8 };
FuzzerInjectionPoint(10);