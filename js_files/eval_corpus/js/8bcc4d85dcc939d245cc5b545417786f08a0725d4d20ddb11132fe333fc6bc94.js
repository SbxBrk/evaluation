
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = { 2147483648: f0 };
FuzzerInjectionPoint(5);
const v5 = new Proxy(BigInt64Array, [0.7271368964971043,-1.7976931348623157e+308,-1000000000.0,-280669.8708537965,257.434601320869,-1000000.0]);
FuzzerInjectionPoint(6);
Object.defineProperties(v5, v1);
FuzzerInjectionPoint(7);