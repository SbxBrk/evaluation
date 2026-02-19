
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-89072.6741142394,-5.0,1e-15,-1000000.0,-0.0,-1000000.0,1.2150702458620258e+307];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(6);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(7);
    try { v7.create(a5, a5); } catch (e) {}
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = new Proxy(v0, { get: f2, getOwnPropertyDescriptor: f1 });
FuzzerInjectionPoint(11);
v11.arguments;
FuzzerInjectionPoint(12);