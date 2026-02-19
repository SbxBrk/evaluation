
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        get b() {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                this.isFinite();
FuzzerInjectionPoint(6);
            } catch(e3) {
FuzzerInjectionPoint(7);
                e3.stack;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v5.b;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v7 = { get: f0 };
FuzzerInjectionPoint(16);
const v9 = new Proxy(f0, v7);
FuzzerInjectionPoint(17);
v9.bind(v7, v9, v9, Proxy, v9);