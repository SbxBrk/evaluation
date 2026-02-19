
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v1 = "__proto__";
FuzzerInjectionPoint(3);
let v3 = "description";
FuzzerInjectionPoint(4);
let v4 = -1673502868n;
FuzzerInjectionPoint(5);
({"d":v1,"h":v3,"length":v4,} = "cos");
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Math.constructor = f6;
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    const v13 = Math.constructor;
FuzzerInjectionPoint(12);
    const v14 = new v13(Math, v0, v13);
FuzzerInjectionPoint(13);
    v14.__proto__ = v0;
FuzzerInjectionPoint(14);
    return v13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f9();
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);