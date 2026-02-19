
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /T[\xe2\x81\xa3]\P{Any}+/dvsy;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return a4[3];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new Proxy(v0, { get: f1 });
FuzzerInjectionPoint(6);
const t5 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(7);
const v13 = new t5();
FuzzerInjectionPoint(8);
try { v13.formatToParts(v8); } catch (e) {}
FuzzerInjectionPoint(9);