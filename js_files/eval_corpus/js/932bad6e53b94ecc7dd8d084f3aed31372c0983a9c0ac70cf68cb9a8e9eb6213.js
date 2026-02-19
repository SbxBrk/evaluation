
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = new Int16Array();
FuzzerInjectionPoint(3);
    v2.unicodeSets = v2;
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Math.asin(f3);
FuzzerInjectionPoint(8);
    /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(9);
    const v7 = /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(10);
    v7.compile(v7);
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);