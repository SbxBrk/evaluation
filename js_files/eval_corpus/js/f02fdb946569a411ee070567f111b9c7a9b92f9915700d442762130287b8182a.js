
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
const v5 = ({ __proto__: v2, ...v3 }).toLocaleString();
FuzzerInjectionPoint(4);
function F6() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = new F6();
FuzzerInjectionPoint(8);
v8.toJSON = v5;
FuzzerInjectionPoint(9);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
    const v15 = {

        get g() {
FuzzerInjectionPoint(12);
            return 0.5669198735960851;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f9();
FuzzerInjectionPoint(18);
const v18 = [v16,v16,[v8]];
FuzzerInjectionPoint(19);
v18["reverse"]();
FuzzerInjectionPoint(20);
function f22() {
FuzzerInjectionPoint(21);
    return v18;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
JSON.parse(JSON.stringify(v18), f22);