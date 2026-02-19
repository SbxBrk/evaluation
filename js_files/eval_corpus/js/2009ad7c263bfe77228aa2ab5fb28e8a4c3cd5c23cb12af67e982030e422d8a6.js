
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.6569100294004997];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = new Date();
FuzzerInjectionPoint(5);
    v7.timeZone = v0;
FuzzerInjectionPoint(6);
    return v7.toLocaleTimeString(1073741825, v7);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f3(1073741825, v0); } catch (e) {}
FuzzerInjectionPoint(9);