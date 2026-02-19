
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0,-1000000.0,7.63027819076914,0.0,-140.69312803030562,206181.8056246615,1000000000.0,-388512.56738285,-1000.0,-343.15604193722993];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 65535, { configurable: true, set: f1 });
FuzzerInjectionPoint(6);
({}).constructor.freeze(v0);
FuzzerInjectionPoint(7);