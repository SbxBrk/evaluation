
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = {

        set b(a5) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
const v10 = new Proxy(v7, { set: f0 });
FuzzerInjectionPoint(10);
v10.b = v10;