
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[(x)(x)(x)\1]/d;
FuzzerInjectionPoint(2);
const v1 = /\u003z/giy;
FuzzerInjectionPoint(3);
const v2 = /a\Wabc+?\1112+/msi;
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v12 = {

        n(a8, a9) {
FuzzerInjectionPoint(7);
            const t0 = a8.constructor;
FuzzerInjectionPoint(8);
            t0(a6, a9);
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f3(v0, v2, v1);
FuzzerInjectionPoint(15);
try { v13.n(f3); } catch (e) {}