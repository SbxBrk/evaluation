
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0();
FuzzerInjectionPoint(5);
let v2 = undefined;
FuzzerInjectionPoint(6);
const v3 = {};
FuzzerInjectionPoint(7);
Object.defineProperty(v3, "toString", { enumerable: true, value: f0 });
FuzzerInjectionPoint(8);
v2 = v3;
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    const v6 = { a: "a" };
FuzzerInjectionPoint(11);
    const v7 = v6.a;
FuzzerInjectionPoint(12);
    v7 != v7;
FuzzerInjectionPoint(13);
    return v6.a;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5.E = v1;
FuzzerInjectionPoint(16);
function f10(a11, a12) {
FuzzerInjectionPoint(17);
    v2.toString();
FuzzerInjectionPoint(18);
    const v14 = {};
FuzzerInjectionPoint(19);
    v14.constructor = f5;
FuzzerInjectionPoint(20);
    const v15 = v14.constructor;
FuzzerInjectionPoint(21);
    const v16 = v15.E;
FuzzerInjectionPoint(22);
    try { v16(); } catch (e) {}
FuzzerInjectionPoint(23);
    const v18 = v15(a12, v1, f0, v16);
FuzzerInjectionPoint(24);
    const v19 = v15();
FuzzerInjectionPoint(25);
    v19.toString(v18);
FuzzerInjectionPoint(26);
    return v19;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f10(v1, f5);
FuzzerInjectionPoint(29);
f10();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(31);
f10(v2, v2);
FuzzerInjectionPoint(32);