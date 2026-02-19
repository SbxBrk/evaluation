
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.0,7.786214092402452e+307,-Infinity];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v8 = [arguments];
FuzzerInjectionPoint(4);
    Reflect.apply(v0.slice, arguments, v8);
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);