
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v9 = {

        p(a6) {
FuzzerInjectionPoint(4);
            "symbol" ^ -2.220446049250313e-16;
FuzzerInjectionPoint(5);
            return -2.220446049250313e-16;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v10 = Array(122);
FuzzerInjectionPoint(9);
    v10.fill(f0);
FuzzerInjectionPoint(10);
    for (let v12 = 0; v12 < 25; v12++) {
FuzzerInjectionPoint(11);
        gc({});
FuzzerInjectionPoint(12);
        const v17 = new Int32Array();
FuzzerInjectionPoint(13);
        function f18(a19, a20) {
FuzzerInjectionPoint(14);
            const v21 = { ...v17 };
FuzzerInjectionPoint(15);
            return a1;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v22 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(19);
    const v24 = ({ __proto__: v10, ...v22 }).toLocaleString();
FuzzerInjectionPoint(20);
    v24.match(v24);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
try { f0(f0); } catch (e) {}