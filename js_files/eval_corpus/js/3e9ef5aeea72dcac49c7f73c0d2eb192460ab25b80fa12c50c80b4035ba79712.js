
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["toString","toString","toString","toString","toString"];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v6 = [v1,"toString"];
FuzzerInjectionPoint(7);
const t6 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(8);
new t6(v6);
FuzzerInjectionPoint(9);