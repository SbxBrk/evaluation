
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4.0733939548737664e+307,-1.7976931348623157e+308,0.8951244297757486,2.0,-418.14477689439514,181653.11535557127,2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = [1.325045565796669e+308,-1.7976931348623157e+308,1.2054034249666361e+308,0.653753602164262,0.0306792343591491,-4.0];
FuzzerInjectionPoint(3);
const v2 = [-1000000000000.0,0.7536554407857617,-1.7976931348623157e+308,-9.223249190792347e+307,1000000.0,-2.0961102891072225e+307];
FuzzerInjectionPoint(4);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
    const v15 = {

        get g() {
FuzzerInjectionPoint(7);
            return v0[Symbol.replace];
FuzzerInjectionPoint(8);
        },

        e: v0,

        b: -2,

        ...a8,

        __proto__: v1,

        a: v2,

        1863: a9,

    };
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = [];
FuzzerInjectionPoint(18);
v16[2] = v16;
FuzzerInjectionPoint(19);
const v17 = [v16];
FuzzerInjectionPoint(20);
const v18 = `
FuzzerInjectionPoint(21);
`;
FuzzerInjectionPoint(22);
const v22 = {

    [v18]: v17,

    get f() {
FuzzerInjectionPoint(25);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
const v23 = { ...v22 };