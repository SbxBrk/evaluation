
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("bigint").trimEnd;
FuzzerInjectionPoint(2);
const v2 = v1.name;
FuzzerInjectionPoint(3);
let v3 = v2.localeCompare(v1, v2, v2, v2);
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    if (!v1) {
FuzzerInjectionPoint(9);
        v3 = f4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
const v11 = f6(v3, v2, v2);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6(f6, "bigint", v11);
FuzzerInjectionPoint(17);