
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.2250738585072014e-308,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
v1.unshift(v1);
FuzzerInjectionPoint(3);
const v3 = [v1,v1,-2.2250738585072014e-308,v1,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
const v5 = { f: v3 };
FuzzerInjectionPoint(5);
const v10 = {

    [""]: 1,

    value: v5,

    get f() {
FuzzerInjectionPoint(9);
        let v9;
FuzzerInjectionPoint(10);
        try { v9 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return v9;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v11 = { ...v10 };