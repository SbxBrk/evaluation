
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [];
FuzzerInjectionPoint(5);
const v3 = Array();
FuzzerInjectionPoint(6);
Object.defineProperty(v3, 255, { writable: true, configurable: true, value: v1 });
FuzzerInjectionPoint(7);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(8);
v4.unshift(f0);
FuzzerInjectionPoint(9);
const v7 = new Float64Array(v4);
FuzzerInjectionPoint(10);
v7["toSorted"]();
FuzzerInjectionPoint(11);