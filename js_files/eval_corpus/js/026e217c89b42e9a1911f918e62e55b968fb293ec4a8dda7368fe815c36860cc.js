
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("toPrimitive").__proto__;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.matchAll] = f2;
FuzzerInjectionPoint(6);