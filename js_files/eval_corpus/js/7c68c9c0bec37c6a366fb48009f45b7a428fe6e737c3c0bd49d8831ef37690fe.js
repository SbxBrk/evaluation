
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.6569100294004997];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Date();
FuzzerInjectionPoint(4);
    v6.timeZone = v0;
FuzzerInjectionPoint(5);
    v6.toLocaleTimeString(1073741825, v6);
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f2(); } catch (e) {}
FuzzerInjectionPoint(9);