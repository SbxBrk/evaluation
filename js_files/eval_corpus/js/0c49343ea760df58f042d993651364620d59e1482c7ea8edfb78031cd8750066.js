
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([1241390054,7,14,4294967296,-1409788010,-10,1073741823,-9]).flat();
FuzzerInjectionPoint(2);
v2.splice(v2);
FuzzerInjectionPoint(3);
const v5 = { f: v2 };
FuzzerInjectionPoint(4);
const v9 = {

    [undefined]: 1,

    value: v5,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v10 = { ...v9 };