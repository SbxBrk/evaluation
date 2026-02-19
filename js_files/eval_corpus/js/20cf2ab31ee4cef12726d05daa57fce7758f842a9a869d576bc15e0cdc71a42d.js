
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435440,18573,128,536870888,-631599323,268435439,-1073741824,-2094353638,-994012385,-128];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        const v12 = {

            ...a7,

            get f() {
FuzzerInjectionPoint(7);
                JSON.stringify(this);
FuzzerInjectionPoint(8);
                return -15n;
FuzzerInjectionPoint(9);
            },

            c: v0,

        };
FuzzerInjectionPoint(12);
        return v12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f5(-15n, f5());
FuzzerInjectionPoint(15);
    return a3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v0, 9, { configurable: true, get: f1, set: f1 });
FuzzerInjectionPoint(18);
try {
FuzzerInjectionPoint(19);
    f1(f1, v0);
FuzzerInjectionPoint(20);
} catch(e16) {
FuzzerInjectionPoint(21);
}