
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-9.53051185113728,9.09897380693884,-4.0];
FuzzerInjectionPoint(2);
const v3 = [2.8336883357526535e+307,Int16Array];
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(5);
    const v9 = v8.freeze(a5);
FuzzerInjectionPoint(6);
    v8.preventExtensions(a6);
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(v2, v3);
FuzzerInjectionPoint(10);
f4(v3);
FuzzerInjectionPoint(11);