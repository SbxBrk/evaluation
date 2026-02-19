
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
function F5(a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.e = "63596";
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new F5("63596", F5, "values");
FuzzerInjectionPoint(9);
function f11(a12) {
FuzzerInjectionPoint(10);
    return f11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = [Infinity,-2.220446049250313e-16,-1.7976931348623157e+308,0.13741403237493066,-4.0,Infinity,0.17244922337130042,-2.805609005668798e+307];
FuzzerInjectionPoint(13);
const v14 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(14);
const v17 = {

    a: v13,

    type: v1,

    execution: "values",

    get g() {
FuzzerInjectionPoint(19);
        return 1364838105n > 1364838105n;
FuzzerInjectionPoint(20);
    },

    1289516400: v14,

    ...v14,

    d: v10,

};
FuzzerInjectionPoint(25);
JSON.parse(JSON.stringify(v17), f11);