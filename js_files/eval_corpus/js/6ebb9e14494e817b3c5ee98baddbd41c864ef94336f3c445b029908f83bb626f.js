
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456,-1856,1399128118,62753,-56147,4294967297,-13,-56319,-1];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = constructor();
FuzzerInjectionPoint(4);
    v3.style = v0;
FuzzerInjectionPoint(5);
    const v5 = v3.Intl.ListFormat;
FuzzerInjectionPoint(6);
    new v5(v5, v3);
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(10);