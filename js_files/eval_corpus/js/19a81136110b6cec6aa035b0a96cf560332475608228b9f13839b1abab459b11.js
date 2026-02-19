
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v5 = { __proto__: f0, b: a4, 1920201441: a4 };
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(0.0);
FuzzerInjectionPoint(9);
f3(Infinity);
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    class C9 {

        constructor(a11) {
FuzzerInjectionPoint(13);
            Object.defineProperty(this, "p26", { set: C9 });
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    const v12 = new C9();
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();