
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
                this.isFinite(this, this);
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
    return v5.b;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = {

    c: f0,

    get: f0,

    set a(a8) {
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
const v11 = new Proxy(f0, v9);
FuzzerInjectionPoint(21);
v11.p9;