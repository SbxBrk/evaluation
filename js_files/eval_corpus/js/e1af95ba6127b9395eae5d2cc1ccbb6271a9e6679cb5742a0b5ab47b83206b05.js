
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [65536,String.fromCodePoint(65536)];
FuzzerInjectionPoint(2);
const v4 = `
FuzzerInjectionPoint(3);
    -(65536 - 65536);
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v8 = JSON.stringify(v3, v3, v4);
FuzzerInjectionPoint(6);
const v11 = {

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.parse(v8); } catch (e) {}
FuzzerInjectionPoint(9);
        return v4;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v12 = { ...v11 };