
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return 1e-15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0.valueOf = f1;
FuzzerInjectionPoint(7);
const v3 = [C0,C0];
FuzzerInjectionPoint(8);
const v5 = Array();
FuzzerInjectionPoint(9);
Object.defineProperty(v5, 255, { writable: true, configurable: true, value: v3 });
FuzzerInjectionPoint(10);
const v6 = { __proto__: v5 };
FuzzerInjectionPoint(11);
v6[253] = C0;
FuzzerInjectionPoint(12);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(13);
v8["toSorted"]();