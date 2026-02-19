
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-89072.6741142394,-5.0,1e-15,-1000000.0,-0.0,-1000000.0,1.2150702458620258e+307];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(4);
    try { v6.create(a4, a4); } catch (e) {}
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Proxy(v0, { get: f1 });
FuzzerInjectionPoint(8);
v10.arguments;
FuzzerInjectionPoint(9);