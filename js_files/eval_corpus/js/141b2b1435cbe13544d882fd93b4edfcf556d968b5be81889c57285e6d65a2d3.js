
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f10(a11) {
FuzzerInjectionPoint(2);
    return f10;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v13 = new WebAssembly.Tag({parameters: ["f32", "i32"]});
FuzzerInjectionPoint(5);
class C20 extends f10 {

}
FuzzerInjectionPoint(7);
let v22 = undefined;
FuzzerInjectionPoint(8);
function f23() {
FuzzerInjectionPoint(9);
    for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(10);
        v24 >>> v24;
FuzzerInjectionPoint(11);
        v22--;
FuzzerInjectionPoint(12);
        eval();
FuzzerInjectionPoint(13);
        "" == eval;
FuzzerInjectionPoint(14);
        const v32 = new Map();
FuzzerInjectionPoint(15);
        [v32];
FuzzerInjectionPoint(16);
        class C34 extends Map {

        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v37 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(20);
    v37[0] = v37;
FuzzerInjectionPoint(21);
    return 2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f23();
FuzzerInjectionPoint(24);
f23();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(26);
f23();