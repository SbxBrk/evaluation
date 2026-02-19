
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
v0 = {};
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = { a: "a" };
FuzzerInjectionPoint(5);
    const v5 = v4.a;
FuzzerInjectionPoint(6);
    v5 != v5;
FuzzerInjectionPoint(7);
    return v4.a;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    v0.toString(a9, a10);
FuzzerInjectionPoint(11);
    const v12 = {};
FuzzerInjectionPoint(12);
    v12.constructor = f3;
FuzzerInjectionPoint(13);
    const v13 = v12.constructor;
FuzzerInjectionPoint(14);
    const v14 = v13();
FuzzerInjectionPoint(15);
    const v15 = v13("a", v14, v14, a9);
FuzzerInjectionPoint(16);
    v15.toString(v14);
FuzzerInjectionPoint(17);
    return v15;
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
FuzzerInjectionPoint(23);