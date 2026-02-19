
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Date[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
const v5 = new Date(Date);
FuzzerInjectionPoint(6);
v5.toJSON();
FuzzerInjectionPoint(7);