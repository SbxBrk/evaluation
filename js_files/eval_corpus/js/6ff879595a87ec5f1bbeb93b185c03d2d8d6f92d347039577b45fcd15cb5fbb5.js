
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    -(8 - 8);
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v6 = JSON.stringify(v1, v1, v2);
FuzzerInjectionPoint(6);
const v9 = {

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.parse(v6); } catch (e) {}
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v10 = { ...v9 };