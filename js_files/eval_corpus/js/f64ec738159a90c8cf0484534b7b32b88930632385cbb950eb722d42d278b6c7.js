
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 33126;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = (14).constructor.prototype;
FuzzerInjectionPoint(5);
v4[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(7);
const v11 = Array(65536);
FuzzerInjectionPoint(8);
v11[14774] = v4;
FuzzerInjectionPoint(9);
v11[8697] = v9;
FuzzerInjectionPoint(10);
JSON.stringify(v11);
FuzzerInjectionPoint(11);