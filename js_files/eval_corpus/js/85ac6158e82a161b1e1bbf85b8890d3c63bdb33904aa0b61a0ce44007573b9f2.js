
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Date(Date)[61];
FuzzerInjectionPoint(2);
const v3 = [Date,Date];
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
Date["parse"](v3);
FuzzerInjectionPoint(8);