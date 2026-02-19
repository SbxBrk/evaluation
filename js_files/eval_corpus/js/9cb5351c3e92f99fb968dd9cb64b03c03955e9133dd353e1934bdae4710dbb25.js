
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(3);
            function f4(a5, a6) {
FuzzerInjectionPoint(4);
                const v8 = {};
FuzzerInjectionPoint(5);
                `bigint${v8}-2${v8}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(6);
                return f4;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        i10;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v18 = Array(122);
FuzzerInjectionPoint(14);
    v18.fill(f0);
FuzzerInjectionPoint(15);
    const v20 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(16);
    const v22 = ({ __proto__: v18, ...v20 }).toLocaleString();
FuzzerInjectionPoint(17);
    v22.match(v22);
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f0(f0); } catch (e) {}