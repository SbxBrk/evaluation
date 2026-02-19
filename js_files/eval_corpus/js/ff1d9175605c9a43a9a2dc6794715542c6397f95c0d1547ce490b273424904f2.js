
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = {};
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v1, "toString", { writable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(9);
const v5 = (13n).constructor;
FuzzerInjectionPoint(10);
try { v5.asIntN(v1); } catch (e) {}
FuzzerInjectionPoint(11);