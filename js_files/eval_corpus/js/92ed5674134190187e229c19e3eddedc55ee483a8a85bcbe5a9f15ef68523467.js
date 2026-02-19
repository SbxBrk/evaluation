
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
let [] = v1;
FuzzerInjectionPoint(3);
try { v1(...v1, ...v1); } catch (e) {}
FuzzerInjectionPoint(4);
const v18 = {

    m(a14, a15) {
FuzzerInjectionPoint(6);
        const v17 = %WasmStruct();
FuzzerInjectionPoint(7);
        return a14;
FuzzerInjectionPoint(8);
    },

};