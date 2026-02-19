
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const v8 = Math.random();
FuzzerInjectionPoint(4);
        const v11 = Array(122);
FuzzerInjectionPoint(5);
        const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
        ({ __proto__: v11, ...v12 }).toLocaleString().match(v8);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Int32Array.toString = f3;
FuzzerInjectionPoint(12);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
    887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f18();
FuzzerInjectionPoint(16);
f18();
FuzzerInjectionPoint(17);