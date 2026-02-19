
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-292765.59311668994,0.784270297344698,1000000000000.0,-2.0,0.9918787667350538];
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.e = "63596";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new F3();
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    return a10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = [Infinity,-2.220446049250313e-16,-1.7976931348623157e+308,0.13741403237493066,-4.0,Infinity,0.17244922337130042,-2.805609005668798e+307];
FuzzerInjectionPoint(11);
const v12 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(12);
const v13 = {

    a: v11,

    type: "values",

    execution: "values",

    1289516400: v12,

    g: v2,

    ...v12,

    d: v8,

};
FuzzerInjectionPoint(21);
JSON.parse(JSON.stringify(v13), f9);