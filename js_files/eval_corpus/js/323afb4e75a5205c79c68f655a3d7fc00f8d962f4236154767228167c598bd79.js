
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = ("0").__proto__;
FuzzerInjectionPoint(3);
    v5.fontcolor(a4);
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "";
FuzzerInjectionPoint(7);
    v8 = t0();
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    "string" + v5;
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2("string", f2());
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);