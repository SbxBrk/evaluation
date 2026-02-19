
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    Array[9] = 8n;
FuzzerInjectionPoint(5);
    const v9 = typeof C1 === "bigint";
FuzzerInjectionPoint(6);
    v9 && v9;
FuzzerInjectionPoint(7);
    return "bigint";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
const v12 = f3(C1, Map);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(f3, v12);