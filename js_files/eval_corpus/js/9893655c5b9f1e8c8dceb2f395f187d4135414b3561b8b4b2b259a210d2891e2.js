
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return f2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = ["valueOf","valueOf","valueOf","valueOf","valueOf"];
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    Object.defineProperty("undefined", 1073741824, { writable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(7);
    return "valueOf";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.valueOf = f5;
FuzzerInjectionPoint(10);
const v7 = ["valueOf",v4];
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
    new Float64Array(v7);
FuzzerInjectionPoint(13);
} catch(e9) {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);