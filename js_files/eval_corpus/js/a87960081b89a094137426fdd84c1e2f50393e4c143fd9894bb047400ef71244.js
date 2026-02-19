
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { (132).reduce(Int32Array); } catch (e) {}
FuzzerInjectionPoint(2);
new Int8Array();
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C8 extends f7 {

    constructor(a10, a11) {
FuzzerInjectionPoint(7);
        const v13 = { construct: eval };
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
class C14 {

}
FuzzerInjectionPoint(12);
let v15 = 2147483647;
FuzzerInjectionPoint(13);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(14);
    let v20 = {};
FuzzerInjectionPoint(15);
    for (; v20--;) {
FuzzerInjectionPoint(16);
        v15 = a19;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f16();
FuzzerInjectionPoint(20);
f16();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(22);
const v24 = f16();
FuzzerInjectionPoint(23);
v24 ?? v24;