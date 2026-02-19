
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = [0.7494214849775932,316216.4987450703,0.04852595334522636,0.7110484197614129,-1.7976931348623157e+308];
FuzzerInjectionPoint(3);
    let v4 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(4);
    with (/\11/msgiy) {
FuzzerInjectionPoint(5);
        v4 **= v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = Array(122);
FuzzerInjectionPoint(8);
    [0.3404125515056595,-801.8990533487378,[0.3404125515056595,0.3404125515056595]];
FuzzerInjectionPoint(9);
    v7.fill(f0);
FuzzerInjectionPoint(10);
    const v13 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(11);
    const v15 = ({ __proto__: v7, ...v13 }).toLocaleString();
FuzzerInjectionPoint(12);
    return v15.match(v15);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(15);