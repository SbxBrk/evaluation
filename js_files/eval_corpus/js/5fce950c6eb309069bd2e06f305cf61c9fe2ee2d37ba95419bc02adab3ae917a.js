
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1.6569100294004997];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return "species";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, "toString", { configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    const v10 = new Date(1073741825);
FuzzerInjectionPoint(8);
    v10.timeZone = v1;
FuzzerInjectionPoint(9);
    return v10.toLocaleTimeString(1073741825, v10);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f6(); } catch (e) {}
FuzzerInjectionPoint(12);