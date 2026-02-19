
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0,1000000000000.0,-3.0];
FuzzerInjectionPoint(2);
const v2 = ([-9.647042020456564e+307,1000.0,5.0,4.0])[1];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    const v8 = [f3];
FuzzerInjectionPoint(8);
    return Reflect.apply(v0.filter, v2, v8);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3.constructor = f6;
FuzzerInjectionPoint(11);
const t10 = f3.constructor;
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);