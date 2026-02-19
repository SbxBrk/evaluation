
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.2577902317551829,1000000000000.0,-0.0];

function F1(a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

    const v8 = Array();

    v8[2236] = -9007199254740991;

    const v9 = a3.toString();

    function f10(a11) {

        a11.endsWith(v8);

    }

    const v13 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];

    JSON.parse(JSON.stringify({ 1289516400: v13, ...v9 }), f10);

}

const v18 = new F1(v0);

const t13 = v18.constructor;

new t13(F1);