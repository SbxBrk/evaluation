
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C7 extends f6 {

    constructor(a9, a10) {
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
        const v14 = { construct: eval };
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
class C16 {

}
FuzzerInjectionPoint(11);
new C16();
FuzzerInjectionPoint(12);
new C16();
FuzzerInjectionPoint(13);
let v19 = 2147483647;
FuzzerInjectionPoint(14);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(15);
    let v24 = {};
FuzzerInjectionPoint(16);
    for (; v24--;) {
FuzzerInjectionPoint(17);
        v19 = a23;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f20();
FuzzerInjectionPoint(21);
f20();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(23);
f20();