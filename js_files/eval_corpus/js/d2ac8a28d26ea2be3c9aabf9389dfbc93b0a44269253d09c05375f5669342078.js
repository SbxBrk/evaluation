
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.2250738585072014e-308,-2.2250738585072014e-308,1.0];
FuzzerInjectionPoint(2);
v2.unshift(v2);
FuzzerInjectionPoint(3);
const v4 = [v2,v2,-2.2250738585072014e-308,v2,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
try { v2.findLast(); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = { f: v4 };
FuzzerInjectionPoint(6);
const v12 = {

    [""]: 1,

    value: v7,

    get f() {
FuzzerInjectionPoint(10);
        let v11;
FuzzerInjectionPoint(11);
        try { v11 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return v11;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v13 = { ...v12 };