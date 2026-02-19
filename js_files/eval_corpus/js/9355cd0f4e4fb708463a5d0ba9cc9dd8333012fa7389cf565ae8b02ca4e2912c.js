
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1073741824);
FuzzerInjectionPoint(2);
const v6 = {

    get f() {
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = JSON.stringify(v2); } catch (e) {}
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v7 = { ...v6 };