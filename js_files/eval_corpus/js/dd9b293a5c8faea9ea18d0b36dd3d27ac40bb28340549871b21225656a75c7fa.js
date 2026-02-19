
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["object","object","object"];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return "object";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const t5 = constructor().Intl.Locale;
FuzzerInjectionPoint(7);
const v9 = new t5(v1);
FuzzerInjectionPoint(8);
v9.b = v9;
FuzzerInjectionPoint(9);