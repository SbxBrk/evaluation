
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.Collator;
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4.get = f5;
FuzzerInjectionPoint(7);
const v8 = new Proxy(v3, v4);
FuzzerInjectionPoint(8);
try { new v8(); } catch (e) {}
FuzzerInjectionPoint(9);