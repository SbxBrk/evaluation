
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    toString(a1, a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Global({ value: "i64", mutable: false }, -757166209n);
FuzzerInjectionPoint(4);
        v3.value = a2;
FuzzerInjectionPoint(5);
        return a1;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v4.toString(); } catch (e) {}