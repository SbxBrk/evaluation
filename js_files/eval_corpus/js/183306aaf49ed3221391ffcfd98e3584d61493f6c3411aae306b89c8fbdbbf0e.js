
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-1.0,-1000000.0,7.63027819076914,0.0,-140.69312803030562,206181.8056246615,1000000000.0,-388512.56738285,-1000.0,-343.15604193722993];
FuzzerInjectionPoint(5);
({}).constructor.freeze(v2);
FuzzerInjectionPoint(6);
const v8 = new Proxy(v2, { deleteProperty: f0 });
FuzzerInjectionPoint(7);
try { v8.pop(); } catch (e) {}
FuzzerInjectionPoint(8);