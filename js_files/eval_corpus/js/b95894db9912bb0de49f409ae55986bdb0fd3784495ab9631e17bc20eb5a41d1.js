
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
    this.f = 2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = new F6();
FuzzerInjectionPoint(9);
v9.toJSON = v5;
FuzzerInjectionPoint(10);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(11);
    const v16 = {

        get g() {
FuzzerInjectionPoint(13);
            return 0.5669198735960851;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f10();
FuzzerInjectionPoint(19);
v17.toJSON = v5;
FuzzerInjectionPoint(20);
const v19 = [v17,v17,[v9,v17]];
FuzzerInjectionPoint(21);
function f21() {
FuzzerInjectionPoint(22);
    return f21;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
JSON.parse(JSON.stringify(v19), f21);