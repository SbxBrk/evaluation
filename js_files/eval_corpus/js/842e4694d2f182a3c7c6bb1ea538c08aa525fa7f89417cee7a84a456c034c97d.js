
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    return { b: a3 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f2(-16);
FuzzerInjectionPoint(5);
f2(-9223372036854775807);
FuzzerInjectionPoint(6);
const v11 = ({}).constructor;
FuzzerInjectionPoint(7);
v11.setPrototypeOf(v8, v11);
FuzzerInjectionPoint(8);