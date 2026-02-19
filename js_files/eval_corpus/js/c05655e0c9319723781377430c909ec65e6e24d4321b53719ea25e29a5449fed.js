
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1073741824];
FuzzerInjectionPoint(2);
const v2 = { f: v1 };
FuzzerInjectionPoint(3);
const v7 = {

    [-6.96499092396468]: -1024,

    value: v2,

    get f() {
FuzzerInjectionPoint(7);
        let v6;
FuzzerInjectionPoint(8);
        try { v6 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v8 = v7.value;
FuzzerInjectionPoint(13);
v8.b = v8;
FuzzerInjectionPoint(14);
const v9 = { ...v7 };