
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { 1073741823: 4294967296, [a3]: "d" };
FuzzerInjectionPoint(3);
    typeof [-1.458869944215973e+308,4.0,-3.0] === "symbol";
FuzzerInjectionPoint(4);
    return "d";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f2("d", 4294967296);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(4294967296, v10);
FuzzerInjectionPoint(10);