
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Date();
FuzzerInjectionPoint(3);
    v6.timeZone = "MIN_SAFE_INTEGER";
FuzzerInjectionPoint(4);
    v6.toLocaleTimeString(1073741825, v6);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2(1073741825, 1073741825); } catch (e) {}
FuzzerInjectionPoint(8);