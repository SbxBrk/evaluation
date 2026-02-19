
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    [0.3404125515056595,-801.8990533487378,[a1,a1,a1,a1]];
FuzzerInjectionPoint(4);
    function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F10(-7.148168457082472e+307);
FuzzerInjectionPoint(8);
    v4.fill(f0);
FuzzerInjectionPoint(9);
    const v18 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(10);
    const v20 = ({ __proto__: v4, ...v18 }).toLocaleString();
FuzzerInjectionPoint(11);
    return v20.match(v20);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(14);