
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,268435441,-354427260,65536,-4294967297,536870888];
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = { f: a6, [a6]: -268435456n, [a5]: -1840275015, __proto__: v0 };
FuzzerInjectionPoint(4);
    return -1840275015;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(-1840275015, 127);
FuzzerInjectionPoint(7);
f4(127, -1840275015);
FuzzerInjectionPoint(8);