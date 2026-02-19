
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(2);
const v2 = Array(v0);
FuzzerInjectionPoint(3);
const v3 = { __proto__: v2 };
FuzzerInjectionPoint(4);
v3[Symbol.isConcatSpreadable] = v3;
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2[9] /= f6;
FuzzerInjectionPoint(9);
v3.concat().push(v0);
FuzzerInjectionPoint(10);