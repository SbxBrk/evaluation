
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = ("0").__proto__;
FuzzerInjectionPoint(3);
    const v6 = `
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        constructor(a10, v6);
FuzzerInjectionPoint(7);
        Uint8Array = v5;
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    "string" + v5;
FuzzerInjectionPoint(11);
    return "string";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(f2("0", f2), f2);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);