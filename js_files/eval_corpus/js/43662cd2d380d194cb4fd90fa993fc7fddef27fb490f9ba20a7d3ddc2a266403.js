
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        a2 & a2;
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1(f1, f0, f1, f1);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v9 = f0();
FuzzerInjectionPoint(11);
v9(v9);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
function f12(a13) {
FuzzerInjectionPoint(15);
    Int8Array.g = Int8Array;
FuzzerInjectionPoint(16);
    function* f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(17);
        yield* Int8Array;
FuzzerInjectionPoint(18);
        return arguments;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v21 = f16();
FuzzerInjectionPoint(21);
    try { v21.drop(arguments); } catch (e) {}
FuzzerInjectionPoint(22);
    return f12;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v23 = f12(f12);
FuzzerInjectionPoint(25);
const v24 = f12();
FuzzerInjectionPoint(26);
v24(v23);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(28);
f12(v24);
FuzzerInjectionPoint(29);