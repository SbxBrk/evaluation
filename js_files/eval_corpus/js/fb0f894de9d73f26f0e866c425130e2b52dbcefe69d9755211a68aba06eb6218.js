
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 512;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    class C7 {

        static [v0] = 16;

    }
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f2(v0, f2, f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(14);
    let v15 = a14 >>> a14;
FuzzerInjectionPoint(15);
    const v16 = v15--;
FuzzerInjectionPoint(16);
    v16 + v16;
FuzzerInjectionPoint(17);
    return v0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = f11();
FuzzerInjectionPoint(20);
f11(v1, v18, v18);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(22);
f11(v18, v8, v8);