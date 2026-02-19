
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Hia+?/dviy;
FuzzerInjectionPoint(2);
/(R\p{gc=Nd})/dvsi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Proxy(v0, { get: f2 });
FuzzerInjectionPoint(7);
v9[8];
FuzzerInjectionPoint(8);