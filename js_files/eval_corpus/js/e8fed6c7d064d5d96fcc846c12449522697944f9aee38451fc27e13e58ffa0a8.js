
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = [-1.6569100294004997];
FuzzerInjectionPoint(5);
Object.defineProperty(v5, "toString", { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    const v11 = new Date();
FuzzerInjectionPoint(8);
    v11.timeZone = v5;
FuzzerInjectionPoint(9);
    v11.toLocaleTimeString(1073741825, v11);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f7(f0, f7); } catch (e) {}
FuzzerInjectionPoint(13);