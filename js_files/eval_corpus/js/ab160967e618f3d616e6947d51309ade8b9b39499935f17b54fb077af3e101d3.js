
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1000000000.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [2.579422340888275,-21.858967426713775,-1.7976931348623157e+308,0.0,Infinity];
FuzzerInjectionPoint(5);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(6);
Object.defineProperty(v3, "valueOf", { configurable: true, value: f1 });
FuzzerInjectionPoint(7);
v2.includes(-16887n, v3);
FuzzerInjectionPoint(8);