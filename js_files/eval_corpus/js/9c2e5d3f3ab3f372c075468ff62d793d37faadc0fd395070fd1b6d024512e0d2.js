
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        let v5 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(5);
        v5++;
FuzzerInjectionPoint(6);
        const v9 = v5 || -65536;
FuzzerInjectionPoint(7);
        v9 ^ v9;
FuzzerInjectionPoint(8);
        Math.abs(v9);
FuzzerInjectionPoint(9);
        return f2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v0.toString = f1;
FuzzerInjectionPoint(18);
v0.toString(f1, v0);
FuzzerInjectionPoint(19);