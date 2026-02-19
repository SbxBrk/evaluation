
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(48, { maxByteLength: 268435439 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v11 = {

        get unscopables() {
FuzzerInjectionPoint(6);
            return this.constructor;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.unscopables.entries(v6);
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7(ArrayBuffer);