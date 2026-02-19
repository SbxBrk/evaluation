
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Int8Array(220);
FuzzerInjectionPoint(4);
const v6 = Array(122);
FuzzerInjectionPoint(5);
Object.defineProperty(v6, 40, { configurable: true, value: v6 });
FuzzerInjectionPoint(6);
const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(7);
const v9 = ({ __proto__: v6, ...v7 }).toLocaleString();
FuzzerInjectionPoint(8);
const v10 = new C0();
FuzzerInjectionPoint(9);
v10.toJSON = v9;
FuzzerInjectionPoint(10);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
    const v17 = {

        get g() {
FuzzerInjectionPoint(13);
            return 0.5669198735960851;
FuzzerInjectionPoint(14);
        },

        d: v3,

        c: v3,

    };
FuzzerInjectionPoint(18);
    return v17;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f11();
FuzzerInjectionPoint(21);
const v19 = [v18,v18,v10];
FuzzerInjectionPoint(22);
v19["reverse"]();
FuzzerInjectionPoint(23);
JSON.stringify(v19);