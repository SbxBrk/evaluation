
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v5 = {

        ...-1791004343,

        b: a3,

        get c() {
FuzzerInjectionPoint(6);
            return a3;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v6 = f2(-21386);
FuzzerInjectionPoint(12);
f2(-1791004343);
FuzzerInjectionPoint(13);
Object.defineProperty(v6, "c", { writable: true, value: [4.0699113496809303e+307,-2.220446049250313e-16,-5.797030773721435,-1e-15,-0.8505992378781269,0.314334305686538,-1.0,5.0] });