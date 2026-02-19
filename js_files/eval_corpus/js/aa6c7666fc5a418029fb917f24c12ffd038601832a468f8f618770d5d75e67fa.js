
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    Object.defineProperty(v2, Symbol.toPrimitive, { configurable: true, value: Symbol });
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = v2.at(v2); } catch (e) {}
FuzzerInjectionPoint(6);
    v4 !== v4;
FuzzerInjectionPoint(7);
    function f6() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = !f6;
FuzzerInjectionPoint(10);
    return v7 || v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = Array(122);
FuzzerInjectionPoint(13);
const v12 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(14);
v12.toString = f1;
FuzzerInjectionPoint(15);
function f13(a14, a15) {
FuzzerInjectionPoint(16);
    return { 3: v12, __proto__: v11 };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f13();
FuzzerInjectionPoint(19);
const v18 = f13();
FuzzerInjectionPoint(20);
v18.slice(v17, v18);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);