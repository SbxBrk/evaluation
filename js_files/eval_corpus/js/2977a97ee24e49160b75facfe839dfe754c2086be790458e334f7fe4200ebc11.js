
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = -2.220446049250313e-16;
FuzzerInjectionPoint(4);
    v2--;
FuzzerInjectionPoint(5);
    return Date.parse(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v0, "valueOf", { writable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(8);
const v6 = [-1.3391604020224373e+308,0.8339499043413702];
FuzzerInjectionPoint(9);
({ __proto__: v6 }).splice(v0);
FuzzerInjectionPoint(10);