
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = a3.toString(a5, v0, a4, a3);
FuzzerInjectionPoint(5);
    function f7(a8) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v9 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(8);
    JSON.parse(JSON.stringify({ 1289516400: v9, ...v6 }), f7);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v14 = new F1(v0);
FuzzerInjectionPoint(11);
const t10 = v14.constructor;
FuzzerInjectionPoint(12);
new t10(F1);
FuzzerInjectionPoint(13);