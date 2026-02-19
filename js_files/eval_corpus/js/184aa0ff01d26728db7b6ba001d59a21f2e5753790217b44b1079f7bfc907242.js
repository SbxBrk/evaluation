
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [8];
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    new Proxy(undefined, {});
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v8 = JSON.stringify(v2, v2, v3);
FuzzerInjectionPoint(6);
const v11 = {

    get f() {
FuzzerInjectionPoint(8);
        let v10;
FuzzerInjectionPoint(9);
        try { v10 = JSON.parse(v8); } catch (e) {}
FuzzerInjectionPoint(10);
        return v10;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v12 = { ...v11 };