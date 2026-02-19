
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        get b() {
FuzzerInjectionPoint(4);
            function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
                this.console.trace(a3, this, a5, f0, a3);
FuzzerInjectionPoint(6);
                return this;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f2(this, this, f2);
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v10.b;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = new Proxy(f0, { get: f0 });
FuzzerInjectionPoint(16);
v14.bind();