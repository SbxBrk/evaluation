
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v6 = /abc?/musg;
FuzzerInjectionPoint(4);
    /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
    function f8(a9, a10) {
FuzzerInjectionPoint(6);
        "string" + ("0").__proto__;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8(v6.__proto__);
FuzzerInjectionPoint(9);
    f8();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);