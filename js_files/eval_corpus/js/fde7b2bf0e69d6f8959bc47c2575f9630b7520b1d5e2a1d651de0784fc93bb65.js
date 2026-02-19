
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,-1.0993411482377103e+308];
FuzzerInjectionPoint(2);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v10 = {

        ...v0,

        a: a8,

        get f() {
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f4(11, 536870887, 536870887, 11);
FuzzerInjectionPoint(13);
f4(536870887, 11, 1756896737, 1756896737);
FuzzerInjectionPoint(14);
Object.defineProperty(v11, v11, { configurable: true, get: f4 });