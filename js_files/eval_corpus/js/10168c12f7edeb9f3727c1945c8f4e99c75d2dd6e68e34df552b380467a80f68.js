
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
const v4 = { __proto__: v2, ...v3 };
FuzzerInjectionPoint(4);
const v5 = v4.toLocaleString();
FuzzerInjectionPoint(5);
function F6() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F6();
FuzzerInjectionPoint(9);
v8.toJSON = v5;
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    const v15 = {

        get g() {
FuzzerInjectionPoint(13);
            return 0.5669198735960851;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v15;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = f9(v3, v3, v4);
FuzzerInjectionPoint(19);
JSON.parse(JSON.stringify([v16,v16,v8]));