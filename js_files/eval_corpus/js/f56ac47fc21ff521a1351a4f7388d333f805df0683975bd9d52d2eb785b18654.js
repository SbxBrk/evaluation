
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v5 = {};
FuzzerInjectionPoint(4);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
            return a9;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        if (null === Date) {
FuzzerInjectionPoint(8);
            let v11 = 6;
FuzzerInjectionPoint(9);
            const v12 = v11++;
FuzzerInjectionPoint(10);
            let v13 = undefined;
FuzzerInjectionPoint(11);
            const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
            let v15 = -4294967295;
FuzzerInjectionPoint(13);
            [v13,v15] = v14;
FuzzerInjectionPoint(14);
            constructor(constructor, [v12,v12,v12], constructor).Intl;
FuzzerInjectionPoint(15);
            new Int16Array(v11);
FuzzerInjectionPoint(16);
            Array(122);
FuzzerInjectionPoint(17);
            [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(18);
            const v26 = {};
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return f1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v27 = f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(26);
function f30(a31, a32) {
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(v27);
FuzzerInjectionPoint(28);
    v27();
FuzzerInjectionPoint(29);
    return a32;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v29.toString = f30;
FuzzerInjectionPoint(32);
class C34 extends Set {

    [v29] = v29;

}