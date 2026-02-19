
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Array.d = Map;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v8 = Math.acosh();
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(9);
            let v15;
FuzzerInjectionPoint(10);
            try { v15 = ("55855").repeat(v8); } catch (e) {}
FuzzerInjectionPoint(11);
            v15.slice(v15);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10();
FuzzerInjectionPoint(16);
    return Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(19);
    const v23 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f4);
FuzzerInjectionPoint(20);
    const v24 = [-14,1073741824,-6,-9007199254740991,-296689230,1073741824];
FuzzerInjectionPoint(21);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(22);
        for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(23);
            v29 >> v24;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        return a20;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    v23.d = F1;
FuzzerInjectionPoint(28);
    a19.d = v23;
FuzzerInjectionPoint(29);
    return f25;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f18(f18);
FuzzerInjectionPoint(32);
f18(f4);
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(34);
f18(f18);
FuzzerInjectionPoint(35);