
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
        const v6 = v5++;
FuzzerInjectionPoint(6);
        Math.abs(v5 || -65536);
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
    return f2();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v0.toString = f1;
FuzzerInjectionPoint(15);
v0.toString();
FuzzerInjectionPoint(16);