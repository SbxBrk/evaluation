
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return "valueOf";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = (14).constructor.prototype;
FuzzerInjectionPoint(5);
v5["valueOf"] = f2;
FuzzerInjectionPoint(6);
const v8 = String.fromCodePoint(65536);
FuzzerInjectionPoint(7);
const v9 = Array(65536);
FuzzerInjectionPoint(8);
v9[14774] = v5;
FuzzerInjectionPoint(9);
v9[8697] = v8;
FuzzerInjectionPoint(10);
JSON.stringify(v9);
FuzzerInjectionPoint(11);