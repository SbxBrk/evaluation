
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,NaN,Infinity,0.2523562760077672,5.0,1000000.0,1.7976931348623157e+308,-1000000000.0,7.17421826180729];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 136, { configurable: true, enumerable: true, get: f1, set: f1 });
FuzzerInjectionPoint(6);
const v4 = new Uint16Array(v0);
FuzzerInjectionPoint(7);
v4.toSorted();
FuzzerInjectionPoint(8);