
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Date[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(5);
const v6 = new Date();
FuzzerInjectionPoint(6);
v6.setMonth(Date, -7);
FuzzerInjectionPoint(7);
const v9 = { [v6]: undefined };
FuzzerInjectionPoint(8);