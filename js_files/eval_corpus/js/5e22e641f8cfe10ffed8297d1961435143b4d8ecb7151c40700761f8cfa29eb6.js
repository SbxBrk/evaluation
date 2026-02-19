
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(1072);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test();
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
("boolean").length;
FuzzerInjectionPoint(7);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(8);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(9);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(10);
        return a22(f15, a22);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f19(f19, f19, f3);
FuzzerInjectionPoint(13);
    return a18;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f15(f3, f3, f15);
FuzzerInjectionPoint(16);