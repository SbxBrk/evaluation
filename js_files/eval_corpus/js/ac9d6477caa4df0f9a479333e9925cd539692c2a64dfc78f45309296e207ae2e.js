
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2 >> a2;
FuzzerInjectionPoint(3);
    v4.constructor(-9223372036854775807n);
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f1.prototype;
FuzzerInjectionPoint(7);
v6.constructor(f1, v6, v6);
FuzzerInjectionPoint(8);