
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return ("undefined").constructor.fromCharCode(255);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
constructor[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
constructor().decodeURI(constructor);
FuzzerInjectionPoint(6);